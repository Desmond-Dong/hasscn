"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xw7"],{pv(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"自动化故障排查",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化故障排查",children:"#"}),"自动化故障排查"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{id:"troubleshooting-your-automation"}),"当自动化没有按预期执行时，请在下面找到对应的症状。每条记录都会说明一种可能的原因以及如何修复。"]}),`
`,(0,r.jsxs)(s.p,{children:["大多数问题都会显示在自动化的",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#traces",children:"跟踪"}),"中，因此请先打开跟踪。要测试自动化或其部分内容，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{id:"testing-your-automation"}),(0,r.jsx)(s.a,{id:"checking-the-state-of-a-condition"}),(0,r.jsx)(s.a,{id:"testing-a-condition"}),(0,r.jsx)(s.a,{id:"testing-an-action"}),(0,r.jsx)(s.a,{id:"testing-all-the-actions"}),(0,r.jsx)(s.a,{id:"triggering-an-automation-manually"}),(0,r.jsx)(s.a,{id:"using-a-simulated-trigger-to-test-an-automation"}),(0,r.jsx)(s.a,{id:"checking-what-triggered-an-automation"}),(0,r.jsx)(s.a,{id:"checking-your-yaml-configuration"}),(0,r.jsx)(s.a,{id:"traces"}),(0,r.jsx)(s.a,{id:"viewing-the-traces-of-an-automation"}),(0,r.jsx)(s.a,{id:"parts-of-a-trace"}),(0,r.jsx)(s.a,{id:"changing-the-number-of-stored-traces"}),(0,r.jsx)(s.a,{id:"testing-templates"}),"测试自动化、跟踪以及测试模板的内容已移至",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"我的自动化不触发",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的自动化不触发",children:"#"}),"我的自动化不触发"]}),`
`,(0,r.jsx)(s.p,{children:"如果你的自动化没有启动、没有运行，或忽略了它的触发器，请使用本节。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-doesnt-trigger-because-it-is-turned-off-disabled"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化已关闭（禁用），因此不会触发"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"触发器等待的变化已经发生，但自动化没有启动，也没有新的跟踪。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["该自动化已关闭。已关闭的自动化不会对其触发器作出反应。你仍然可以手动运行其动作，因此 ",(0,r.jsx)(s.strong,{children:"运行动作"})," 仍然可用。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果编辑器显示 ",(0,r.jsx)(s.strong,{children:"自动化已禁用"}),"，请选择 ",(0,r.jsx)(s.strong,{children:"启用"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-with-a-numeric-state-crossed-threshold-trigger-doesnt-trigger-when-the-value-is-already-past-the-threshold"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"使用数值状态跨越阈值触发器的自动化在数值已越过阈值时不会触发"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["该自动化有一个 ",(0,r.jsx)(s.strong,{children:"数值状态越过阈值"})," 触发器。值高于或低于阈值，但自动化没有启动。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["该触发器仅在值越过阈值时作出反应。如果在自动化开启或 Home Assistant 启动时，值已经越过阈值，触发器会等到该值回到另一侧并再次越过阈值。有关详细信息，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/how-automations-react-to-changes/index.html#triggers-react-to-changes",children:"触发器对变化作出反应"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"等待该值再次越过阈值。"}),`
`,(0,r.jsxs)(s.li,{children:["如果还要在其他时刻检查该值，请添加另一个触发器，例如设置为 ",(0,r.jsx)(s.strong,{children:"启动"})," 的 ",(0,r.jsx)(s.strong,{children:"Home Assistant"})," 触发器，并添加具有相同阈值的 ",(0,r.jsx)(s.strong,{children:"数值状态"})," 条件。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-with-a-state-changed-trigger-doesnt-trigger-for-open-or-detected-because-the-raw-state-is-on"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"使用状态变化触发器的自动化不会针对“打开”或“检测到”触发，因为原始状态是“on”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["该自动化有一个带有 ",(0,r.jsx)(s.strong,{children:"到"})," 或 ",(0,r.jsx)(s.strong,{children:"从"})," 状态的 ",(0,r.jsx)(s.strong,{children:"状态变化"})," 触发器。实体在 UI 中变为该状态，但自动化没有启动。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["UI 会以可读形式显示状态，例如，门传感器显示 ",(0,r.jsx)(s.strong,{children:"打开"}),"。触发器比较的是原始状态，原始状态可能不同，例如 ",(0,r.jsx)(s.code,{children:"on"}),"。如果你输入的是 UI 显示的状态，它与原始状态不匹配。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})}),` 并找到该实体。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：",(0,r.jsx)(s.strong,{children:"状态"})," 列显示原始状态。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"在触发器中，从列表中选择状态，或输入原始状态。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-with-a-state-changed-trigger-and-a-from-state-doesnt-trigger-after-the-device-was-unavailable"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"使用状态变化触发器和 From 状态的自动化在设备不可用后不会触发"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["该自动化有一个带有 ",(0,r.jsx)(s.strong,{children:"从"})," 状态的 ",(0,r.jsx)(s.strong,{children:"状态变化"})," 触发器，例如，从 ",(0,r.jsx)(s.code,{children:"off"})," 到 ",(0,r.jsx)(s.code,{children:"on"}),"。实体现在处于 ",(0,r.jsx)(s.strong,{children:"到"})," 状态，但自动化没有启动。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["该实体在此期间处于不可用状态，例如，因为设备失去了连接。变化是从 ",(0,r.jsx)(s.code,{children:"unavailable"})," 到 ",(0,r.jsx)(s.code,{children:"on"}),"，而不是从 ",(0,r.jsx)(s.code,{children:"off"})," 到 ",(0,r.jsx)(s.code,{children:"on"}),"，因此 ",(0,r.jsx)(s.strong,{children:"从"})," 状态不匹配。有关详细信息，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/how-automations-react-to-changes/index.html#what-counts-as-a-change",children:"什么算作变化"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["如果无论之前的状态是什么，自动化都应作出反应，请移除 ",(0,r.jsx)(s.strong,{children:"从"})," 状态："]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"状态变化"})," 触发器中，清除 ",(0,r.jsx)(s.strong,{children:"从"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"这样，当实体从不可用状态恢复时，触发器也会作出反应。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-doesnt-start-while-something-stays-true-because-triggers-only-react-to-changes"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"某条件持续为真时自动化不会启动，因为触发器只响应变化"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"你期望在某个条件为真期间启动自动化，例如，在温度较高期间。但自动化没有启动，或只启动一次。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["触发器会对变化作出反应。它们不会持续检查某件事是否仍然为真。例如，",(0,r.jsx)(s.strong,{children:"数值状态越过阈值"})," 触发器会在值越过阈值时作出一次反应。有关详细信息，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/how-automations-react-to-changes/index.html#triggers-react-to-changes",children:"触发器对变化作出反应"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"为自动化应启动的时刻使用触发器，并用一个 条件 表示该时刻必须为真的内容。"}),`
`,(0,r.jsxs)(s.li,{children:["要定期检查某件事，请使用 ",(0,r.jsx)(s.strong,{children:"时间模式"})," 触发器，并添加表示必须为真的内容的条件。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我的自动化触发了但什么也没发生",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的自动化触发了但什么也没发生",children:"#"}),"我的自动化触发了，但什么也没发生"]}),`
`,(0,r.jsx)(s.p,{children:"如果自动化启动了，但灯光、设备或通知没有响应，请使用本节。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-triggered-but-its-actions-didnt-run-stopped-because-a-condition-failed"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化已触发但动作未运行：“因条件不满足而停止”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"跟踪显示自动化已启动，但设备没有变化。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-5",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["自动化的某个条件未满足，因此自动化在动作之前停止了。在跟踪列表中，该次运行会标记为 ",(0,r.jsx)(s.strong,{children:"已停止，因为条件未满足"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-5",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开该次运行的跟踪"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[`在图中，选择结束该路径的条件。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：",(0,r.jsx)(s.strong,{children:"步骤详情"})," 显示该条件的结果。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["调整该条件。要检查它，请在编辑器中",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#testing-a-condition",children:"测试该条件"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-stopped-at-an-action-stopped-on-error"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化在某个动作处停止：“因错误而停止”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["跟踪显示自动化已启动，但它在某个动作处停止了。在跟踪列表中，该次运行会标记为 ",(0,r.jsx)(s.strong,{children:"因错误停止"}),"，并显示错误。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-6",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-6",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"该动作失败，例如，因为某个选项的值错误，或设备返回了错误。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-6",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-6",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开该次运行的跟踪"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[`在图中，选择失败的动作。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：",(0,r.jsx)(s.strong,{children:"步骤详情"})," 显示该错误。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["修复该动作。要检查它，请在编辑器中",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#testing-an-action",children:"测试该动作"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-finished-but-an-action-with-continue-on-error-didnt-do-anything"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化已完成，但设置为出错时继续的动作没有任何效果"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"跟踪显示自动化已完成，但其中一个动作没有产生效果。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-7",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-7",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["该动作失败了，但已为其开启 ",(0,r.jsx)(s.strong,{children:"出错时继续"}),"。随后自动化会继续执行下一个动作，该次运行仍会完成。错误会显示在跟踪和日志中。在自动化编辑器中，该动作会显示 [mdi:alert-circle-check]，工具提示为 ",(0,r.jsx)(s.strong,{children:"如果此动作失败，下一个动作仍会运行。"})]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-7",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-7",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开该次运行的跟踪"}),`，并选择该动作。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：",(0,r.jsx)(s.strong,{children:"步骤详情"})," 显示错误。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["修复该动作。如果此动作失败时自动化应停止，请在该动作的 ",(0,r.jsx)(s.strong,{children:"菜单"})," [mdi:dots-vertical] 中关闭 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/editor/index.html#continuing-after-an-action-fails",children:(0,r.jsx)(s.strong,{children:"出错时继续"})}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"action-ran-without-an-error-but-its-area-floor-or-label-target-has-no-matching-devices"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"动作运行无错误，但其区域、楼层或标签目标没有匹配的设备"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"跟踪显示该动作运行且没有错误，但没有设备发生变化。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-8",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-8",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"该动作的目标（例如一个 区域、一个 设备 或一个标签）不包含该动作可以控制的实体。例如，你在一个没有灯的区域内打开灯光。Home Assistant 随后会跳过该动作而不报错。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-8",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-8",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开该次运行的跟踪"}),`，并选择该动作。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：",(0,r.jsx)(s.strong,{children:"步骤详情"})," 显示目标。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["检查目标是否包含正确类型的实体，例如，",(0,r.jsx)(s.strong,{children:"打开灯光"})," 动作所需的灯光实体。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"action-doesnt-change-an-offline-device-because-its-entity-is-unavailable"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"动作不会改变离线设备，因为其实体不可用"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"跟踪显示该动作已运行，但设备没有变化。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-9",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-9",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["设备离线，因此其实体不可用。Home Assistant 会跳过不可用的实体，日志会显示类似 ",(0,r.jsx)(s.code,{children:"Referenced entities light.kitchen are missing or not currently available"})," 的警告。某些集成仍会发送命令，并在设备无响应时显示错误。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-9",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-9",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})})," 并查找该警告或错误。"]}),`
`,(0,r.jsxs)(s.li,{children:["检查该实体的状态。如果为 ",(0,r.jsx)(s.strong,{children:"不可用"}),"，请检查设备是否有电源和连接。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-didnt-run-while-it-was-still-running-stopped-because-only-a-single-execution-is-allowed"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化在上次运行尚未结束时不会再次运行：“因只允许单次执行而停止”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["上一次运行仍在进行时（例如在延迟期间），自动化又启动了，但新的运行没有开始。在跟踪列表中，新的运行会标记为 ",(0,r.jsx)(s.strong,{children:"已停止，因为只允许单次执行"})," 或 ",(0,r.jsx)(s.strong,{children:"已停止，因为已达到最大并行运行数"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["有关说明和解决方法，请参阅",(0,r.jsx)(s.a,{href:"#i-see-an-already-running-warning-in-the-logs",children:"我在日志中看到“已在运行”警告"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"更新实体动作不会刷新实体，且不显示错误"}),`
`,(0,r.jsxs)(s.h4,{id:"症状",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,r.jsxs)(s.p,{children:["你运行了 ",(0,r.jsx)(s.strong,{children:"更新实体"})," 动作，但某个实体的状态没有变化。跟踪显示该动作已运行，日志中也没有错误。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-10",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-10",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"该实体很可能属于这样一种集成：它从设备或服务接收数据，而不是主动请求数据。此动作无法刷新此类实体，因此 Home Assistant 会忽略该请求。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-10",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-10",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["检查该集成如何获取数据。有关步骤，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html#how-this-action-works-for-polled-and-pushed-entities",children:"此动作对轮询实体和推送实体的工作方式"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"如果该集成接收数据，请从动作中移除该实体。每当设备或服务发送新数据时，该实体都会更新。"}),`
`,(0,r.jsx)(s.li,{children:"如果该集成主动请求数据，请至少等待 10 秒，然后再次运行该动作。许多集成即使你更频繁地请求，也最多每 10 秒更新一次数据。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"更新实体动作日志：“Update for ... fails”"}),`
`,(0,r.jsxs)(s.h4,{id:"症状-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,r.jsx)(s.p,{children:"日志会显示“Update for YOUR_ENTITY_ID fails”，随后是结尾为“NotImplementedError: Update method not implemented”的回溯。自动化会继续执行，动作中的其他实体仍会更新。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-11",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-11",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"该实体很可能属于这样一种集成：它接收数据，而不是主动请求数据。它没有更新函数，因此无法按请求刷新。Home Assistant 会记录该错误，并让该实体保持原样。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-11",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-11",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})})," 并记下错误中的实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["从 ",(0,r.jsx)(s.strong,{children:"更新实体"})," 动作中移除该实体。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果该集成的页面说明它主动请求数据，请为该集成",(0,r.jsx)(s.a,{href:"/home-assistant/help/reporting_issues/index.html",children:"报告问题"}),"。请附上日志消息。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在自动化下一次运行后，该错误将不再出现；每当其集成接收到新数据时，该实体仍会更新。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我的自动化在更新后停止工作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的自动化在更新后停止工作",children:"#"}),"我的自动化在更新后停止工作"]}),`
`,(0,r.jsx)(s.p,{children:"如果某个原本可用的自动化在你更新或重启 Home Assistant 后，或在你更换或重命名设备后失效，请使用本节。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-that-was-waiting-in-a-delay-wait-or-for-at-least-duration-didnt-finish-after-a-restart"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"处于延迟、等待或至少持续时长中的自动化在重启后未完成"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["某个自动化正在等待，例如处于延迟、等待中，或处于带有 ",(0,r.jsx)(s.strong,{children:"至少持续"})," 的触发器中。在 Home Assistant 重启后（例如为安装更新而重启），该自动化没有继续。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-12",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-12",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["当 Home Assistant 重启时，它会停止正在运行的自动化。正在进行中的延迟、等待或 ",(0,r.jsx)(s.strong,{children:"至少持续"})," 时长会丢失。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-12",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-12",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["对于长时间等待，不要使用延迟。相反，请为自动化应继续的时刻使用触发器，例如 ",(0,r.jsx)(s.strong,{children:"时间"})," 触发器。如果要同时处理重启，请添加设置为 ",(0,r.jsx)(s.strong,{children:"启动"})," 的 ",(0,r.jsx)(s.strong,{children:"Home Assistant"})," 触发器，并添加检查自动化是否仍需要运行的条件。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-stopped-working-after-renaming-an-entity-referenced-entities-are-missing-or-not-currently-available"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"重命名实体后自动化停止工作：“引用的实体……缺失或当前不可用”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"该自动化以前能与某个实体配合工作，但现在它不启动，或其动作不会改变该实体。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-13",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-13",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["实体 ID 发生了变化，例如因为你重命名了它。当实体 ID 变化时，Home Assistant 不会更新自动化，因此自动化仍使用旧的实体 ID。对于动作，日志会显示类似 ",(0,r.jsx)(s.code,{children:"Referenced entities light.kitchen are missing or not currently available"})," 的警告。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-13",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-13",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsx)(s.li,{children:"在使用旧实体的每个触发器、条件和动作中，重新选择该实体。"}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-with-a-device-trigger-condition-or-action-is-unavailable-after-replacing-the-device-unknown-device"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"更换设备后，使用设备触发器、条件或动作的自动化不可用：“未知设备”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["该自动化具有 ",(0,r.jsx)(s.strong,{children:"设备"})," 类型的触发器、条件或动作。在你更换或添加设备后，自动化编辑器显示 ",(0,r.jsx)(s.strong,{children:"自动化不可用"}),"，并且 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 显示 ",(0,r.jsx)(s.strong,{children:"自动化 … 设置失败"}),"，并带有类似 ",(0,r.jsx)(s.code,{children:"Unknown device"})," 的错误。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-14",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-14",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"设备"})," 触发器、条件或动作通过内部 ID 引用设备。如果你再次添加同一设备，Home Assistant 会保留其 ID。但如果它是不同的设备（例如用于替换损坏设备的替代品），则会获得新的 ID。如果你在移除其集成超过 30 天后再次添加它，它也可能获得新的 ID，因为 Home Assistant 只保留已移除设备 30 天。此时自动化引用的就是已不存在的设备。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-14",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-14",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 并选择该问题。"]}),`
`,(0,r.jsx)(s.li,{children:"选择用于编辑该自动化的链接。"}),`
`,(0,r.jsxs)(s.li,{children:["在每个 ",(0,r.jsx)(s.strong,{children:"设备"})," 触发器、条件和动作中，重新选择该设备。如果编辑器显示 ",(0,r.jsx)(s.strong,{children:"此设备已不存在。它已被以下设备替换："})," 以及设备名称，请选择 ",(0,r.jsx)(s.strong,{children:"更新"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-is-unavailable-after-an-update-automation-is-unavailable-or-failed-to-set-up"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"更新后自动化不可用：“自动化不可用”或“设置失败”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["在你更新 Home Assistant 后，自动化编辑器显示 ",(0,r.jsx)(s.strong,{children:"自动化不可用"}),"，或 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 显示 ",(0,r.jsx)(s.strong,{children:"自动化 … 设置失败"})," 或 ",(0,r.jsx)(s.strong,{children:"… 使用了未知动作"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-15",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-15",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"该更新更改或移除了自动化使用的某些内容，例如某个触发器的选项，或某个集成的动作。自动化的配置不再有效，因此 Home Assistant 无法设置它。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-15",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-15",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})}),` 并选择该问题。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"结果：该问题会显示错误。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/latest-release-notes/",rel:"noopener noreferrer",target:"_blank",children:"发行说明"}),"中查看向后不兼容的变更，了解更改了什么。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择用于编辑该自动化的链接，修正该自动化，然后选择 ",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我找不到我的设备或按钮作为触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我找不到我的设备或按钮作为触发器",children:"#"}),"我找不到我的设备或按钮作为触发器"]}),`
`,(0,r.jsx)(s.p,{children:"如果添加触发器时设备、遥控器或按钮没有显示，或者没有显示任何触发器，请使用本节内容。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"device-trigger-shows-no-triggers-for-a-device"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"设备触发器对某个设备显示“无触发器”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["在",(0,r.jsx)(s.strong,{children:"设备"}),"触发器中，您选择了自己的设备，但触发器列表显示",(0,r.jsx)(s.strong,{children:"无触发器"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["并非每个集成都提供设备触发器。如果没有设备触发器，",(0,r.jsx)(s.strong,{children:"设备"}),"触发器对该设备就没有任何可提供的内容。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-16",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-16",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"改用设备上某个实体的触发器："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在自动化编辑器中，选择",(0,r.jsx)(s.strong,{children:"添加触发器"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"按目标"}),`选项卡上，选择该设备的一个实体。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：将显示该实体的触发器，例如",(0,r.jsx)(s.strong,{children:"状态已改变"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您选择设备本身，则只会显示适合其各实体的触发器，例如",(0,r.jsx)(s.strong,{children:"灯已打开"}),"。",(0,r.jsx)(s.strong,{children:"状态已改变"}),"不在其中。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"选择合适的触发器。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"button-or-remote-presses-arent-shown-as-automation-triggers-because-the-button-is-an-event-entity"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"按钮或遥控器的按压操作未显示为自动化触发器，因为该按钮是事件实体"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["您的按钮或遥控器有一个以 ",(0,r.jsx)(s.code,{children:"event."})," 开头的实体，但您找不到将其按压操作作为触发器。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-1",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["按钮按压操作是事件实体的事件。它们有自己的触发器：",(0,r.jsx)(s.strong,{children:"事件已接收"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-17",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-17",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在自动化编辑器中，选择",(0,r.jsx)(s.strong,{children:"添加触发器"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"按目标"}),"选项卡上，选择按钮的事件实体或其设备。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"事件已接收"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"事件类型"}),"下，选择应启动自动化的按压操作，例如单击。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["更多信息，请参阅",(0,r.jsxs)(s.a,{href:"/home-assistant/triggers/event.received/index.html",children:[(0,r.jsx)(s.strong,{children:"事件已接收"}),"触发器"]}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"device-or-entity-isnt-in-the-list-when-adding-an-automation-trigger-because-it-is-disabled"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"添加自动化触发器时设备或实体不在列表中，因为它已被禁用"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"添加触发器时，设备或实体不在列表中。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-2",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["该设备或实体已被禁用。添加触发器时不会显示已禁用的设备和实体。有关禁用的作用，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#hidden-versus-disabled-entities",children:"隐藏实体与已禁用实体"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-18",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-18",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[`执行以下操作之一：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["对于设备，打开",(0,r.jsx)(s.strong,{children:"设备"}),"选项卡，选择该设备。选择",(0,r.jsx)(s.strong,{children:"编辑设置"})," [mdi:pencil]，开启",(0,r.jsx)(s.strong,{children:"启用设备"}),"，然后选择",(0,r.jsx)(s.strong,{children:"更新"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["对于实体，打开",(0,r.jsx)(s.strong,{children:"实体"}),"选项卡。要显示已禁用的实体，请在",(0,r.jsx)(s.strong,{children:"筛选器"}),"中的",(0,r.jsx)(s.strong,{children:"状态"}),"下选择",(0,r.jsx)(s.strong,{children:"已禁用"}),"。选择该实体，然后选择",(0,r.jsx)(s.strong,{children:"设置"})," [mdi:cog-outline]，开启",(0,r.jsx)(s.strong,{children:"已启用"}),"，然后选择",(0,r.jsx)(s.strong,{children:"更新"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我的等待延迟或至少持续时长未按预期工作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的等待延迟或至少持续时长未按预期工作",children:"#"}),"我的“等待”、“延迟”或“至少持续”时长未按预期工作"]}),`
`,(0,r.jsx)(s.p,{children:"如果延迟、等待或超时被提前中断、永不结束，或根本没有等待，请使用本节内容。"}),`
`,(0,r.jsxs)(s.p,{children:["如果自动化在等待期间 Home Assistant 重启了，请参阅",(0,r.jsx)(s.a,{href:"#automation-that-was-waiting-in-a-delay-wait-or-for-at-least-duration-didnt-finish-after-a-restart",children:"处于等待状态的自动化未完成"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"trigger-with-for-at-least-reacts-later-than-the-duration-or-not-at-all"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"带有“至少持续”的触发器比设定的时长更晚反应，或根本没有反应"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["触发器设置了",(0,r.jsx)(s.strong,{children:"至少持续"}),"时长，但自动化启动得比预期晚，或根本没有启动。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-3",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["一旦实体离开触发器中的状态，",(0,r.jsx)(s.strong,{children:"至少持续"}),"计时器就会停止。当实体回到该状态时，计时器会以完整时长重新开始。例如，运动传感器短暂地再次检测到运动，会在清除状态下重新开始 10 分钟的",(0,r.jsx)(s.strong,{children:"至少持续"}),"计时。属性的变化不会重启计时器。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-19",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-19",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"历史记录"}),"面板中，检查该实体在时长期间是否有短暂的变化。"]}),`
`,(0,r.jsx)(s.li,{children:"如果实体来回变化，请选择更短的时长，或使用变化不那么频繁的实体。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"wait-for-a-trigger-action-never-finishes-or-always-waits-for-the-timeout"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"“等待触发器”动作永不结束，或总是等待到超时"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["跟踪记录显示自动化正在",(0,r.jsx)(s.strong,{children:"等待触发器"}),"动作处等待，尽管实体已经处于触发器所等待的状态。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-4",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"等待触发器"}),"只对等待开始之后发生的变化做出反应。如果等待开始时实体已经处于该状态，则没有变化，因此等待不会结束。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-20",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-20",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果状态已经存在时希望立即继续，请改用",(0,r.jsx)(s.strong,{children:"等待模板"}),"。如果模板已经为真，它会立即继续。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果只想等待有限的时间，请设置",(0,r.jsx)(s.strong,{children:"超时（可选）"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"wait-for-a-trigger-or-wait-for-a-template-action-continues-after-the-timeout"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"“等待触发器”或“等待模板”动作在超时后继续执行"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化有一个带超时的",(0,r.jsx)(s.strong,{children:"等待触发器"}),"或",(0,r.jsx)(s.strong,{children:"等待模板"}),"动作。当超时结束时，自动化继续执行后续动作，尽管它所等待的事情并没有发生。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-5",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"超时后继续"}),"默认是开启的。这样自动化会在超时后继续执行，就像等待已经完成一样。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-21",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-21",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果超时结束时自动化应该停止，请关闭",(0,r.jsx)(s.strong,{children:"超时后继续"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果后续动作只应在等待完成时才运行，请在",(0,r.jsx)(s.strong,{children:"如果-那么"}),"构建块中检查 ",(0,r.jsx)(s.code,{children:"wait.completed"}),"。当超时结束了等待时，它为 ",(0,r.jsx)(s.code,{children:"false"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"wait-for-a-template-action-doesnt-wait"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"“等待模板”动作不等待"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化在",(0,r.jsx)(s.strong,{children:"等待模板"}),"动作处立即继续执行。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-6",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-6",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["如果等待开始时模板已经为真，",(0,r.jsx)(s.strong,{children:"等待模板"}),"会立即继续。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-22",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-22",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["要等待变化，请改用",(0,r.jsx)(s.strong,{children:"等待触发器"}),"。它只在等待开始之后有变化时才继续。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"delay-or-wait-is-cut-short-in-restart-mode"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"在重启模式下延迟或等待被提前中断"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"跟踪记录显示一次运行在延迟或等待期间停止了，同时同一时刻开始了新的一次运行。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-7",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-7",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["自动化使用了",(0,r.jsx)(s.strong,{children:"重启"}),(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/modes/index.html",children:"模式"}),"。当自动化仍在运行时再次启动，Home Assistant 会停止上一次运行（包括其延迟或等待），并开始新的一次运行。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-23",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-23",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["如果希望正在进行的延迟或等待完成，请",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/editor/index.html#changing-the-mode-of-an-automation",children:"更改模式"}),"，例如改为",(0,r.jsx)(s.strong,{children:"单一"}),"模式，以在自动化运行期间忽略新的启动。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我的自动化运行得太频繁或运行了两次",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的自动化运行得太频繁或运行了两次",children:"#"}),"我的自动化运行得太频繁或运行了两次"]}),`
`,(0,r.jsx)(s.p,{children:"如果自动化运行了两次、运行了多次，或不断重复运行，请使用本节内容。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-with-a-state-changed-trigger-starts-although-the-state-didnt-change-because-an-attribute-changed"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"带有“状态已改变”触发器的自动化启动了，尽管状态没有改变，因为属性改变了"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化有一个",(0,r.jsx)(s.strong,{children:"状态已改变"}),"触发器，但它启动的次数比状态变化的次数多。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-8",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-8",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["该触发器没有设置",(0,r.jsx)(s.strong,{children:"从"}),"和",(0,r.jsx)(s.strong,{children:"到"}),"状态。这样它会对该实体的每一次变化做出反应，包括其属性的变化，例如灯的亮度或传感器的电池电量。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-24",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-24",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"状态已改变"}),"触发器中，在",(0,r.jsx)(s.strong,{children:"到"}),"下选择自动化应响应的状态。要响应每一次状态变化但不响应属性变化，请选择",(0,r.jsx)(s.strong,{children:"任意状态（忽略属性变化）"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-runs-twice-at-the-same-moment-because-several-triggers-react-to-the-same-change"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化在同一时刻运行了两次，因为多个触发器对同一变化做出了反应"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"跟踪记录列表显示了几乎同时发生的两次或更多次运行。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-9",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-9",children:"#"}),"说明"]}),`
`,(0,r.jsx)(s.p,{children:"自动化有多个触发器，或一个包含多个实体的触发器，它们对同一变化做出了反应。例如，针对某个灯的触发器和针对包含该灯的分组的触发器，都会在灯打开时做出反应。每个做出反应的触发器都会启动自动化。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-25",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-25",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开这些运行的跟踪记录"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：在每个跟踪记录的顶部，",(0,r.jsx)(s.strong,{children:"触发来源"}),"会显示启动该次运行的触发器。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"移除不需要的触发器或实体，或添加条件以忽略其中之一。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-starts-many-times-in-a-short-time-because-the-sensor-changes-back-and-forth"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化在短时间内启动了很多次，因为传感器来回变化"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"自动化一次又一次地启动，例如每隔几秒就启动一次。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-10",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-10",children:"#"}),"说明"]}),`
`,(0,r.jsx)(s.p,{children:"触发器中的实体快速来回变化，例如在检测到和清除之间切换的运动传感器，或接近阈值的功率传感器。每一次变化都会启动自动化。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-26",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-26",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在触发器中，将",(0,r.jsx)(s.strong,{children:"至少持续"}),`设置为一段时长，例如 1 分钟。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"这样触发器只会在实体保持新状态达到该时长后才做出反应。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我在日志中看到已在运行警告",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我在日志中看到已在运行警告",children:"#"}),"我在日志中看到“已在运行”警告"]}),`
`,(0,r.jsxs)(s.p,{children:["如果日志显示 ",(0,r.jsx)(s.code,{children:"Already running"})," 或 ",(0,r.jsx)(s.code,{children:"Maximum number of runs exceeded"}),"，请使用本节内容。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-didnt-start-while-it-was-still-running-already-running-or-maximum-number-of-runs-exceeded"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化在上一次运行仍在进行时未能启动：“已在运行”或“超出最大运行次数”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"自动化在上一次运行仍在进行时（例如在延迟期间）启动了，而新的一次运行没有启动。您会看到以下一项或两项："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["日志中显示一条警告，包含您的自动化名称以及 ",(0,r.jsx)(s.code,{children:"Already running"})," 或 ",(0,r.jsx)(s.code,{children:"Maximum number of runs exceeded"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在跟踪记录列表中，新的一次运行被标记为",(0,r.jsx)(s.strong,{children:"已停止，因为只允许单次执行"}),"或",(0,r.jsx)(s.strong,{children:"已停止，因为已达到最大并行运行次数"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-11",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-11",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["自动化的",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/modes/index.html",children:"模式"}),"决定了当它在上一次运行仍在进行时启动会发生什么。在默认模式",(0,r.jsx)(s.strong,{children:"单一"}),"下，Home Assistant 不会启动新的一次运行，并记录 ",(0,r.jsx)(s.code,{children:"Already running"})," 警告。在",(0,r.jsx)(s.strong,{children:"排队"}),"和",(0,r.jsx)(s.strong,{children:"并行"}),"模式下，当达到最大运行次数时，它会记录 ",(0,r.jsx)(s.code,{children:"Maximum number of runs exceeded"}),"。这是这些模式的正常工作方式，而不是错误。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-27",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-27",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果自动化也应该处理新的启动，请",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/editor/index.html#changing-the-mode-of-an-automation",children:"更改模式"}),"，例如改为",(0,r.jsx)(s.strong,{children:"重启"}),"。对于",(0,r.jsx)(s.strong,{children:"排队"}),"和",(0,r.jsx)(s.strong,{children:"并行"}),"模式，您还可以",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/modes/index.html#setting-the-maximum-number-of-runs",children:"提高最大运行次数"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果自动化应该跳过新的启动，并且您不想要该警告，请",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/modes/index.html#changing-the-warning-in-the-logs",children:"更改日志中的警告"}),"，例如改为 ",(0,r.jsx)(s.code,{children:"silent"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"有东西被打开或关闭了但我不知道原因",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#有东西被打开或关闭了但我不知道原因",children:"#"}),"有东西被打开或关闭了，但我不知道原因"]}),`
`,(0,r.jsx)(s.p,{children:"如果灯、开关或其他设备自行打开或关闭，而您想知道是什么改变了它，请使用本节内容。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"light-or-switch-turns-on-or-off-by-itself-find-the-automation-or-other-cause"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"灯或开关自行打开或关闭：找出自动化或其他原因"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"一盏灯打开了，一个开关关闭了，或另一个实体发生了变化，而您不知道是什么导致的。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-12",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-12",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["可能是某个自动化、脚本、场景、人员、集成或设备本身改变了该实体。Home Assistant 会在实体的",(0,r.jsx)(s.strong,{children:"活动"}),"中记录导致变化的原因。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-28",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-28",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"打开该实体，例如在仪表盘上选择它。"}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"活动"}),`部分，选择该变化的条目。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：",(0,r.jsx)(s.strong,{children:"活动详情"}),"对话框会打开。在",(0,r.jsx)(s.strong,{children:"发生了什么"}),`下，它会显示导致变化的原因，例如：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"由自动化："}),"或",(0,r.jsx)(s.strong,{children:"由脚本："}),"，以及自动化或脚本的名称。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"由"}),"以及某个在界面或应用中进行更改的人员的姓名。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"通过"}),"以及某个集成的名称，例如当场景或动作改变了它时。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果是自动化或脚本导致的变化，请选择",(0,r.jsx)(s.strong,{children:"查看跟踪记录"}),"以查看它运行的原因。只有当 Home Assistant 仍保留该次运行的跟踪记录时，才会显示",(0,r.jsx)(s.strong,{children:"查看跟踪记录"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["要查看在那段时间前后执行的所有动作以及执行者，请前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_action_history/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_action_history.svg",alt:"Open 设置 > 工具 > 动作历史 in your Home Assistant instance."})})," 并选择日期范围。"]}),`
`,(0,r.jsxs)(s.li,{children:["要查看哪些自动化、脚本和场景使用了该实体，请在实体对话框中选择",(0,r.jsx)(s.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(s.strong,{children:"相关"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"activity-details-show-no-cause-was-recorded-for-this-activity-for-a-device-change"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"设备变化的活动详情显示“未记录此活动的原因”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["在该变化的",(0,r.jsx)(s.strong,{children:"活动详情"}),"中，Home Assistant 显示",(0,r.jsx)(s.strong,{children:"未记录此活动的原因。"})]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-13",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-13",children:"#"}),"说明"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 没有记录导致变化的原因。通常，变化来自 Home Assistant 之外，例如来自设备上的按钮、制造商的应用、设备本身的定时计划，或控制该设备的其他系统。集成也可能在没有原因的情况下报告变化。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-29",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-29",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_action_history/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_action_history.svg",alt:"Open 设置 > 工具 > 动作历史 in your Home Assistant instance."})}),"，选择包含该变化的日期范围，并检查可能改变该设备的动作。如果没有找到匹配的动作，请继续进行以下检查。"]}),`
`,(0,r.jsx)(s.li,{children:"检查设备和制造商的应用中是否有控制该设备的定时计划、场景或自动化。"}),`
`,(0,r.jsxs)(s.li,{children:["检查集成的文档，以及 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})})," 下的日志，查看该集成所做的更改。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我的自动化在错误的时间运行",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的自动化在错误的时间运行",children:"#"}),"我的自动化在错误的时间运行"]}),`
`,(0,r.jsx)(s.p,{children:"如果时间、日出或日落自动化运行得太早、太晚、运行了两次，或者根本没有运行，请使用本章节。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"time-or-time-pattern-trigger-runs-hours-too-early-or-too-late-because-the-time-zone-is-wrong"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"时间或时间模式触发器提前或延后数小时运行，因为时区错误"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["带有",(0,r.jsx)(s.strong,{children:"时间"}),"或",(0,r.jsx)(s.strong,{children:"时间模式"}),"触发器的自动化在错误的小时运行，且总是相差相同的小时数。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"时间触发器使用 Home Assistant 的时区。如果它被设置为与你不同的时区，时间就会不对。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System > Home information in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"Region"}),"卡片上，在",(0,r.jsx)(s.strong,{children:"Time zone"}),"下，选择你的时区。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"time-pattern-trigger-runs-once-an-hour-instead-of-every-few-minutes"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"时间模式触发器每小时运行一次，而非每隔几分钟"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["自动化有一个",(0,r.jsx)(s.strong,{children:"时间模式"}),"触发器，例如",(0,r.jsx)(s.strong,{children:"Minutes"}),"设置为 ",(0,r.jsx)(s.code,{children:"5"}),"。它每小时运行一次，而不是每 5 分钟运行一次。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-1",children:"#"}),"Description"]}),`
`,(0,r.jsxs)(s.p,{children:["单独一个数字表示确切的值。",(0,r.jsx)(s.strong,{children:"Minutes"}),"设置为 ",(0,r.jsx)(s.code,{children:"5"})," 表示在每小时的第 5 分钟运行。要每 5 分钟运行一次，该值前面需要加一个 ",(0,r.jsx)(s.code,{children:"/"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-1",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"时间模式"}),"触发器中，将",(0,r.jsx)(s.strong,{children:"Minutes"}),"设置为 ",(0,r.jsx)(s.code,{children:"/5"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"/"})," 从整点开始计数，因此 ",(0,r.jsx)(s.code,{children:"/5"})," 会在每小时第 0、5、10 分钟等时刻运行。请使用能整除 60 的值，例如 ",(0,r.jsx)(s.code,{children:"/5"}),"、",(0,r.jsx)(s.code,{children:"/10"})," 或 ",(0,r.jsx)(s.code,{children:"/15"}),"，以获得均匀的间隔。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"sunrise-or-sunset-trigger-with-an-offset-runs-too-early-or-too-late"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"带偏移的日出或日落触发器运行过早或过晚"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsx)(s.p,{children:"自动化有一个带偏移量的太阳触发器，它在日出或日落之前运行而不是之后，或者相反。"}),`
`,(0,r.jsxs)(s.h4,{id:"description-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-2",children:"#"}),"Description"]}),`
`,(0,r.jsxs)(s.p,{children:["偏移量被设置为在事件之前。在",(0,r.jsx)(s.strong,{children:"日出"}),"、",(0,r.jsx)(s.strong,{children:"日落"}),"和",(0,r.jsx)(s.strong,{children:"太阳"}),"触发器中，负偏移量表示在事件之前，正偏移量表示在事件之后。在编辑器中，",(0,r.jsx)(s.strong,{children:"Offset"}),"会将其显示为",(0,r.jsx)(s.strong,{children:"Before"}),"或",(0,r.jsx)(s.strong,{children:"After"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-2",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在触发器中，在",(0,r.jsx)(s.strong,{children:"Offset"}),"下，选择",(0,r.jsx)(s.strong,{children:"After"}),"。在 YAML 中，从偏移量中移除 ",(0,r.jsx)(s.code,{children:"-"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"sun-triggers-are-off-by-minutes-or-hours-because-the-home-location-is-wrong"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"太阳触发器偏差几分钟或几小时，因为家庭位置设置错误"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsx)(s.p,{children:"带有太阳触发器的自动化的运行时间与真实的日出或日落时间不同。"}),`
`,(0,r.jsxs)(s.h4,{id:"description-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-3",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 根据你家的位置计算日出和日落时间。如果位置不对，时间就会不对。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-3",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System > Home information in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"Location"}),"卡片上，选择",(0,r.jsx)(s.strong,{children:"Edit"}),"，然后设置你家的位置。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"time-trigger-with-a-date-and-time-helper-runs-at-midnight"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"使用日期和时间辅助元素的时间触发器在午夜运行"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"时间"}),"触发器使用了",(0,r.jsx)(s.strong,{children:"Value of a date/time helper or timestamp-class sensor"}),"，而自动化在午夜运行。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-4",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"日期和时间辅助元素只有日期，没有时间。触发器随后会在该天开始时的午夜运行。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-4",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})})," 并选择该日期和时间辅助元素。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"Settings"})," [mdi:cog-outline]。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"What do you want to input"}),"下，选择",(0,r.jsx)(s.strong,{children:"Date and time"}),"或",(0,r.jsx)(s.strong,{children:"Time"}),"，然后选择",(0,r.jsx)(s.strong,{children:"Update"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[`设置辅助元素的时间。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"结果：触发器会在辅助元素设置的时间运行。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"time-trigger-with-a-helper-or-timestamp-sensor-doesnt-run"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"使用辅助元素或时间戳传感器的时间触发器不会运行"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"时间"}),"触发器使用了",(0,r.jsx)(s.strong,{children:"Value of a date/time helper or timestamp-class sensor"}),"，而自动化没有在实体的时间运行。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-5",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"实体的日期和时间已经过去，或者传感器不可用或未知。触发器只会在未来的日期和时间运行。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-5",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 并检查实体的状态。"]}),`
`,(0,r.jsx)(s.li,{children:"如果日期和时间已过，请设置一个新的。如果传感器不可用，请检查提供它的设备或集成。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"time-trigger-in-the-skipped-hour-doesnt-run-on-the-day-daylight-saving-time-starts"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"夏令时开始当天，跳过时段内的时间触发器不会运行"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["在时钟拨快的那天，带有",(0,r.jsx)(s.strong,{children:"时间"}),"触发器的自动化没有运行。触发器的时间落在被跳过的那一小时内，例如 02:30。其他时间的触发器照常运行。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-6",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-6",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"当时钟拨快时，某些时间在那天并不存在，例如 02:30。设置为此类时间的触发器在那天不会运行。它会在第二天再次运行。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-6",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-6",children:"#"}),"Resolution"]}),`
`,(0,r.jsx)(s.p,{children:"如果自动化必须每天运行，请选择一个时钟不变的时间："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"时间"}),"触发器中，设置一个在你所在时区时钟变更的夜间时段之外的时间，例如白天的时间。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"time-trigger-in-the-repeated-hour-runs-twice-on-the-day-daylight-saving-time-ends"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"夏令时结束当天，重复时段内的时间触发器会运行两次"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["在时钟拨回的那天，带有",(0,r.jsx)(s.strong,{children:"时间"}),"触发器的自动化运行了两次。触发器的时间落在重复出现的那一小时内，例如 02:30。其他时间的触发器照常只运行一次。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-7",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-7",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"当时钟拨回时，某些时间会出现两次，例如 02:30。设置为此类时间的触发器会在两个时刻都运行。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-7",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-7",children:"#"}),"Resolution"]}),`
`,(0,r.jsx)(s.p,{children:"如果自动化必须只运行一次，请选择一个时钟不变的时间："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"时间"}),"触发器中，设置一个在你所在时区时钟变更的夜间时段之外的时间，例如白天的时间。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"保存自动化时出现错误",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保存自动化时出现错误",children:"#"}),"保存自动化时出现错误"]}),`
`,(0,r.jsxs)(s.p,{children:["如果保存自动化失败，或显示诸如 ",(0,r.jsx)(s.code,{children:"Message malformed"})," 之类的错误，请使用本章节。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"saving-an-automation-shows-message-malformed"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"保存自动化时显示“消息格式错误”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["保存自动化时，Home Assistant 显示一个以 ",(0,r.jsx)(s.code,{children:"Message malformed:"})," 开头的错误，并且自动化未被保存。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-8",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-8",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 会在你保存时检查自动化。其中某些内容无效，例如触发器或动作所需的某个选项为空，或者其值不被允许。错误消息会指出无效的部分。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-8",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-8",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"阅读错误消息，找出无效的触发器、条件或动作。"}),`
`,(0,r.jsx)(s.li,{children:"填写或更正该选项，然后再次保存。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"saving-an-automation-in-yaml-mode-shows-a-yaml-error"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"以 YAML 模式保存自动化时显示 YAML 错误"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsx)(s.p,{children:"你在 YAML 中编辑了自动化，保存时显示来自 YAML 的错误，例如关于缩进的错误。"}),`
`,(0,r.jsxs)(s.h4,{id:"description-9",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-9",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"YAML 无效，例如由于缩进错误，或冒号后缺少空格。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-9",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-9",children:"#"}),"Resolution"]}),`
`,(0,r.jsx)(s.p,{children:"修复错误所指出的那一行，然后再次保存。如果你不确定问题出在哪里，请切换回可视化编辑器，并在那里进行修改。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"saving-a-new-automation-shows-cannot-save-automation-without-a-name"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"保存新自动化时显示“无法保存没有名称的自动化”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["保存新自动化时，Home Assistant 显示",(0,r.jsx)(s.strong,{children:"Cannot save automation without a name"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-10",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-10",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"新自动化需要先有一个名称才能保存。"}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-10",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-10",children:"#"}),"Resolution"]}),`
`,(0,r.jsx)(s.p,{children:"在保存对话框中输入一个名称，然后再次保存。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"论坛上的示例不起作用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#论坛上的示例不起作用",children:"#"}),"论坛上的示例不起作用"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你从论坛或指南复制了一个示例，而它在你的自动化中不起作用，请使用本章节。较旧的示例通常使用后来已重命名的键。旧键仍然有效，但将它们与新键混用会导致问题。关于已重命名的键，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html#older-yaml-syntax",children:"旧版 YAML 语法"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"part-of-a-pasted-example-disappears-in-the-yaml-editor"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"粘贴的示例在 YAML 编辑器中部分消失，因为新旧键混用"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsx)(s.p,{children:"你在 YAML 模式下将一个较旧示例的一部分粘贴到了你的自动化中。保存或切换回可视化编辑器后，示例中的触发器、条件或动作消失了。"}),`
`,(0,r.jsxs)(s.h4,{id:"description-11",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-11",children:"#"}),"Description"]}),`
`,(0,r.jsxs)(s.p,{children:["该示例使用了旧键，例如 ",(0,r.jsx)(s.code,{children:"trigger:"}),"，而你的自动化已经有了新键，例如 ",(0,r.jsx)(s.code,{children:"triggers:"}),"。当两个键同时存在时，编辑器会保留新键并丢弃旧键下的所有内容。不会显示任何错误。"]}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-11",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-11",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`在示例中，将键改为当前的名称。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["例如，将 ",(0,r.jsx)(s.code,{children:"trigger:"})," 改为 ",(0,r.jsx)(s.code,{children:"triggers:"}),"，将 ",(0,r.jsx)(s.code,{children:"platform:"})," 改为 ",(0,r.jsx)(s.code,{children:"trigger:"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`将示例中的条目粘贴到你的自动化已有的键之下。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["例如，将触发器粘贴到 ",(0,r.jsx)(s.code,{children:"triggers:"})," 之下，而不是作为第二个 ",(0,r.jsx)(s.code,{children:"triggers:"})," 列表。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"保存自动化。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-in-a-yaml-file-isnt-set-up-cannot-specify-both"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"YAML 文件中的自动化未完成设置：“不能同时指定 'trigger' 和 'triggers'”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["你在 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 或其他 YAML 文件中编写的自动化未生效。",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 显示",(0,r.jsx)(s.strong,{children:"Automation … failed to set up"}),"，并带有诸如 ",(0,r.jsx)(s.code,{children:"Cannot specify both 'trigger' and 'triggers'. Please use 'triggers' only."})," 之类的错误。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-12",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-12",children:"#"}),"Description"]}),`
`,(0,r.jsx)(s.p,{children:"自动化在同一位置同时使用了旧键和新键。Home Assistant 不知道该使用哪一个，因此没有设置该自动化。错误会指出这些键，例如："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"Cannot specify both 'trigger' and 'triggers'. Please use 'triggers' only."})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"Cannot specify both 'platform' and 'trigger'. Please use 'trigger' only."})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"Cannot specify both 'service' and 'action'. Please use 'action' only."})}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-12",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-12",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"在 YAML 文件中，找到该自动化以及错误所指出的键。"}),`
`,(0,r.jsxs)(s.li,{children:[`移除旧键：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["对于 ",(0,r.jsx)(s.code,{children:"trigger:"})," 和 ",(0,r.jsx)(s.code,{children:"triggers:"}),"、",(0,r.jsx)(s.code,{children:"condition:"})," 和 ",(0,r.jsx)(s.code,{children:"conditions:"}),"，或 ",(0,r.jsx)(s.code,{children:"action:"})," 和 ",(0,r.jsx)(s.code,{children:"actions:"}),"，将旧列表中的条目移到新列表中，然后移除旧键。"]}),`
`,(0,r.jsxs)(s.li,{children:["对于同一触发器中的 ",(0,r.jsx)(s.code,{children:"platform:"})," 和 ",(0,r.jsx)(s.code,{children:"trigger:"}),"，或同一动作中的 ",(0,r.jsx)(s.code,{children:"service:"})," 和 ",(0,r.jsx)(s.code,{children:"action:"}),`，保留带有你想要的值的那个键，移除另一个。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果两个值都需要，请为每个值添加单独的触发器或动作。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["重新加载你的自动化。具体步骤请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html#reloading-automations",children:"重新加载自动化"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"saving-shows-unable-to-determine-action-or-unexpected-value-for-condition"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"保存时显示“无法确定动作”或“条件值意外”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["保存自动化时，Home Assistant 显示 ",(0,r.jsx)(s.code,{children:"Message malformed:"}),"，并带有 ",(0,r.jsx)(s.code,{children:"Unable to determine action"})," 或 ",(0,r.jsx)(s.code,{children:"Unexpected value for condition: 'None'"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-13",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-13",children:"#"}),"Description"]}),`
`,(0,r.jsxs)(s.p,{children:["在自动化层级，",(0,r.jsx)(s.code,{children:"triggers:"}),"、",(0,r.jsx)(s.code,{children:"conditions:"})," 和 ",(0,r.jsx)(s.code,{children:"actions:"})," 是复数形式。标识条目的键保持单数形式：条件以 ",(0,r.jsx)(s.code,{children:"- condition:"})," 开头，动作调用以 ",(0,r.jsx)(s.code,{children:"- action:"})," 开头。如果动作以 ",(0,r.jsx)(s.code,{children:"- actions:"})," 开头，或条件以 ",(0,r.jsx)(s.code,{children:"- conditions:"})," 开头，Home Assistant 就无法判断该条目是什么。"]}),`
`,(0,r.jsxs)(s.p,{children:["条目内部更深层的复数键是正确的。例如，",(0,r.jsx)(s.strong,{children:"Or"}),"条件或",(0,r.jsx)(s.strong,{children:"Choose"}),"选项有自己的 ",(0,r.jsx)(s.code,{children:"conditions:"})," 列表。"]}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-13",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-13",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在每个动作中，将 ",(0,r.jsx)(s.code,{children:"- actions:"})," 改回 ",(0,r.jsx)(s.code,{children:"- action:"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在每个条件中，将 ",(0,r.jsx)(s.code,{children:"- conditions:"})," 改回 ",(0,r.jsx)(s.code,{children:"- condition:"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"保存自动化。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我的自动化在手动运行时表现不同",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的自动化在手动运行时表现不同",children:"#"}),"我的自动化在手动运行时表现不同"]}),`
`,(0,r.jsxs)(s.p,{children:["如果自动化在你选择",(0,r.jsx)(s.strong,{children:"Run actions"}),"时有效，但在触发器发生时无效，或者相反，请使用本章节。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"actions-work-with-run-actions-but-not-when-the-trigger-happens"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"通过运行动作执行时正常，但触发器触发时不工作"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["自动化在你选择",(0,r.jsx)(s.strong,{children:"Run actions"}),"时有效，但在触发器发生时无效。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-14",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-14",children:"#"}),"Description"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Run actions"}),"会跳过触发器和条件。如果动作以这种方式有效，问题通常出在触发器或条件上。也可能是某个动作在真实运行中表现不同，例如因为它使用了 ",(0,r.jsx)(s.code,{children:"trigger"})," 数据，或者因为某个实体在那一刻处于另一种状态。"]}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-14",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-14",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开真实运行的跟踪记录"}),"，并检查它是如何结束的："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果跟踪记录列表中没有该时刻的运行记录，说明触发器没有响应。请查看",(0,r.jsx)(s.a,{href:"#my-automation-doesnt-trigger",children:"我的自动化没有触发"}),"下的原因。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果运行被标记为",(0,r.jsx)(s.strong,{children:"Stopped because a condition failed"}),"，请查看",(0,r.jsx)(s.a,{href:"#my-automation-triggered-but-nothing-happened",children:"我的自动化已触发，但没有任何反应"}),"下的原因。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果运行被标记为",(0,r.jsx)(s.strong,{children:"Stopped on error"}),"，或者它已完成但某个动作没有产生效果，请在图表中选择该动作。",(0,r.jsx)(s.strong,{children:"Step details"}),"会显示错误或它使用的值。关于原因，请参阅",(0,r.jsx)(s.a,{href:"#automation-stopped-at-an-action-stopped-on-error",children:"自动化在某个动作处停止"}),"，以及",(0,r.jsx)(s.a,{href:"#my-automation-triggered-but-nothing-happened",children:"我的自动化已触发，但没有任何反应"}),"下的其他原因。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-fails-with-run-actions-but-works-when-the-trigger-happens-because-there-is-no-trigger-data"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"通过运行动作执行时自动化失败，但触发器触发时正常，因为没有触发器数据"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"Symptom"}),`
`,(0,r.jsxs)(s.p,{children:["自动化在触发器发生时有效，但当你选择",(0,r.jsx)(s.strong,{children:"Run actions"}),"或使用",(0,r.jsx)(s.strong,{children:"Automation: Trigger"}),"动作时，它会显示错误或做出其他行为。"]}),`
`,(0,r.jsxs)(s.h4,{id:"description-15",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-15",children:"#"}),"Description"]}),`
`,(0,r.jsxs)(s.p,{children:["当你手动运行自动化时，没有触发器，因此没有触发器数据。使用 ",(0,r.jsx)(s.code,{children:"trigger"})," 的模板（例如 ",(0,r.jsx)(s.code,{children:"{{ trigger.to_state.state }}"}),"）没有值，而",(0,r.jsx)(s.strong,{children:"Triggered by"}),"条件也会因为缺少触发器 ID 而无法通过。"]}),`
`,(0,r.jsxs)(s.h4,{id:"resolution-15",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-15",children:"#"}),"Resolution"]}),`
`,(0,r.jsxs)(s.p,{children:["让真实的触发器发生，或者",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#using-a-simulated-trigger-to-test-an-automation",children:"使用模拟触发器"}),"以真实的触发器数据测试自动化。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Automation: Trigger"}),"动作无法传递触发器数据，因此它对测试使用 ",(0,r.jsx)(s.code,{children:"trigger"})," 的模板没有帮助。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我条件的表现不符合预期",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我条件的表现不符合预期",children:"#"}),"我条件的表现不符合预期"]}),`
`,(0,r.jsx)(s.p,{children:"如果条件本应通过却没有通过，或者本不应通过却通过了，请使用本节内容。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-doesnt-start-when-its-condition-becomes-true-later"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"条件稍后变为真时自动化不会启动"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"触发器触发时，条件并未满足。之后条件满足了，但自动化却没有启动。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-14",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-14",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["条件只在触发器触发后立即检查一次。条件在之后变为真时，并不会启动自动化。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/how-automations-react-to-changes/index.html#conditions-check-the-current-state",children:"条件检查当前状态"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-30",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-30",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"当（When）"}),"下，选择",(0,r.jsx)(s.strong,{children:"添加触发器"}),"，并添加一个针对使条件变为真的变化的触发器。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"结果：自动化也会在那个时刻启动，并重新检查其条件。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["示例请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/how-automations-react-to-changes/index.html#when-two-things-must-both-be-true",children:"当两个条件必须同时为真时"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-only-runs-when-all-its-conditions-are-met-instead-of-any-of-them"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化仅在所有条件都满足时运行，而非任一条件满足"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"自动化有多个条件，您期望其中任一条件满足时它就会运行。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-15",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-15",children:"#"}),"说明"]}),`
`,(0,r.jsx)(s.p,{children:"该自动化只有在所有条件都满足时才会运行。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-31",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-31",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["若要在至少一个条件满足时运行自动化，请将这些条件放入一个",(0,r.jsx)(s.strong,{children:"或（Or）"}),"构建块中："]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"并且满足条件（And if）"}),"下，选择",(0,r.jsx)(s.strong,{children:"添加条件"}),"，然后选择",(0,r.jsx)(s.strong,{children:"构建块"})," > ",(0,r.jsx)(s.strong,{children:"或"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["通过手柄 [mdi:drag-horizontal-variant] 将条件拖入",(0,r.jsx)(s.strong,{children:"或"}),"构建块中。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"numeric-state-condition-doesnt-pass-when-the-value-is-exactly-at-the-threshold"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"数值恰好等于阈值时数值状态条件不通过"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化有一个",(0,r.jsx)(s.strong,{children:"数值状态"}),"条件。数值正好等于阈值，但条件没有通过。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-16",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-16",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"高于"}),"和",(0,r.jsx)(s.strong,{children:"低于"}),"不包含阈值本身。例如，",(0,r.jsx)(s.strong,{children:"高于"}),"设置为 20 时，正好为 20 的数值不会通过。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-32",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-32",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"如果数值可能正好等于阈值，并且应该通过，请将阈值设置得稍低一些，以匹配传感器的精度："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"数值状态"}),"条件中，修改阈值。例如，对于报告整数的传感器，将",(0,r.jsx)(s.strong,{children:"高于"}),"设置为 19 以包含 20。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["对于带小数的传感器，请改用与 ",(0,r.jsx)(s.code,{children:">="})," 进行比较的",(0,r.jsx)(s.strong,{children:"模板"}),"条件。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"numeric-state-condition-doesnt-pass-while-the-entity-is-unavailable"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"实体不可用时数值状态条件不通过"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化有一个",(0,r.jsx)(s.strong,{children:"数值状态"}),"条件，而实体不可用或未知。条件没有通过。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-17",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-17",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["当数值不可用或未知时，",(0,r.jsx)(s.strong,{children:"数值状态"}),"条件不会通过。当阈值来自另一个不可用或未知的实体时，也是如此。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-33",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-33",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})}),"，检查实体的状态，以及阈值实体（如果使用）的状态。"]}),`
`,(0,r.jsx)(s.li,{children:"如果不可用，请检查设备是否有电源和连接。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"state-condition-with-for-at-least-doesnt-pass-after-a-restart"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"带至少持续时长的状态条件在重启后不通过"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化有一个带",(0,r.jsx)(s.strong,{children:"至少持续"}),"的",(0,r.jsx)(s.strong,{children:"状态"}),"条件。Home Assistant 重启后，条件没有通过，尽管实体已保持该状态很长时间。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-18",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-18",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["重启后，Home Assistant 从启动那一刻起计算实体保持其状态的时间。",(0,r.jsx)(s.strong,{children:"状态"}),"条件的",(0,r.jsx)(s.strong,{children:"至少持续"}),"时长从重启时开始计算。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-34",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-34",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"等待重启后经过该时长，或者选择一个更短的时长。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"time-condition-across-midnight-doesnt-pass-after-midnight-because-of-days-of-the-week"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"跨越午夜的时间条件在午夜后不通过，因为星期设置"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化有一个带",(0,r.jsx)(s.strong,{children:"星期几"}),"的",(0,r.jsx)(s.strong,{children:"时间"}),"条件，以及一个跨午夜的时间范围，例如周五的",(0,r.jsx)(s.strong,{children:"晚于"})," 22:00 和",(0,r.jsx)(s.strong,{children:"早于"})," 06:00。周六凌晨 02:00，条件没有通过。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-19",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-19",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"星期几"}),"检查的是当前日期。午夜之后，日期已经是周六，而不是周五。跨午夜的时间范围本身是有效的。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-35",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-35",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["要精确覆盖一个夜晚，例如从周五 22:00 到周六 06:00，请将该范围拆分为",(0,r.jsx)(s.strong,{children:"或"}),"构建块中的两个",(0,r.jsx)(s.strong,{children:"时间"}),"条件："]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"并且满足条件（And if）"}),"下，选择",(0,r.jsx)(s.strong,{children:"添加条件"}),"，然后选择",(0,r.jsx)(s.strong,{children:"构建块"})," > ",(0,r.jsx)(s.strong,{children:"或"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"或"}),"构建块中，添加两个",(0,r.jsx)(s.strong,{children:"时间"}),`条件：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["一个将",(0,r.jsx)(s.strong,{children:"晚于"}),"设置为 22:00，",(0,r.jsx)(s.strong,{children:"星期几"}),"设置为周五。"]}),`
`,(0,r.jsxs)(s.li,{children:["一个将",(0,r.jsx)(s.strong,{children:"早于"}),"设置为 06:00，",(0,r.jsx)(s.strong,{children:"星期几"}),"设置为周六。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["移除旧的",(0,r.jsx)(s.strong,{children:"时间"}),"条件。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"template-condition-doesnt-pass-although-the-template-gives-a-result"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"模板给出了结果但模板条件不通过"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化有一个",(0,r.jsx)(s.strong,{children:"模板"}),"条件。在模板编辑器中，模板给出的结果是 ",(0,r.jsx)(s.code,{children:"on"}),"、",(0,r.jsx)(s.code,{children:"yes"})," 或 ",(0,r.jsx)(s.code,{children:"1"})," 之类的值，但条件没有通过。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-20",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-20",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"模板"}),"条件只在模板给出 ",(0,r.jsx)(s.code,{children:"true"})," 时才通过。任何其他结果，例如 ",(0,r.jsx)(s.code,{children:"on"}),"、",(0,r.jsx)(s.code,{children:"yes"})," 或数字，都不会通过。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-36",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-36",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["修改模板，使其给出 ",(0,r.jsx)(s.code,{children:"true"})," 或 ",(0,r.jsx)(s.code,{children:"false"}),"，例如使用 ",(0,r.jsx)(s.code,{children:"=="})," 或 ",(0,r.jsx)(s.code,{children:">"})," 这样的比较。要检查结果，请在模板编辑器中",(0,r.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#testing-a-template",children:"测试模板"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"condition-doesnt-pass-error-evaluating-condition-in-the-logs"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"条件不通过：日志中出现“评估条件出错”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["一个条件没有通过，日志中显示类似 ",(0,r.jsx)(s.code,{children:"Error evaluating condition in '<name of your automation>'"})," 的警告。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-21",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-21",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["条件无法被检查，例如，因为实体不存在，或者其状态在",(0,r.jsx)(s.strong,{children:"数值状态"}),"条件中不是数字。无法被检查的条件不会通过。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-37",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-37",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"，检查错误。"]}),`
`,(0,r.jsx)(s.li,{children:"修复条件，例如选择一个已存在的实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我无法编辑删除或重命名我的自动化",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我无法编辑删除或重命名我的自动化",children:"#"}),"我无法编辑、删除或重命名我的自动化"]}),`
`,(0,r.jsx)(s.p,{children:"如果自动化是只读的、无法删除，或者重命名后仍保留旧的实体 ID，请使用本节内容。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-cant-be-edited-or-deleted-this-automation-cannot-be-edited-from-the-ui"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化无法编辑或删除：“此自动化无法从 UI 编辑”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["自动化编辑器显示",(0,r.jsx)(s.strong,{children:"此自动化无法从 UI 编辑，因为它未存储在 automations.yaml 文件中，或者没有 ID。"}),"，或者删除时显示",(0,r.jsx)(s.strong,{children:"只有 automations.yaml 中的自动化才能被删除。"})]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-22",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-22",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["该自动化是在 ",(0,r.jsx)(s.code,{children:"automations.yaml"})," 文件之外以 YAML 方式设置的，或者它没有 ",(0,r.jsx)(s.code,{children:"id"}),"。Home Assistant 只能更改 ",(0,r.jsx)(s.code,{children:"automations.yaml"})," 中具有 ",(0,r.jsx)(s.code,{children:"id"})," 的自动化。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-38",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-38",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["要在 UI 中编辑该自动化，请选择",(0,r.jsx)(s.strong,{children:"迁移"}),"。Home Assistant 会打开一个可编辑的副本。保存副本后，请从您的 YAML 配置中移除旧的自动化。"]}),`
`,(0,r.jsx)(s.li,{children:"要删除该自动化，请从您的 YAML 配置中移除它，然后重新加载自动化或重启 Home Assistant。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-created-from-a-blueprint-i-can-only-change-the-blueprint-inputs"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"从蓝图创建的自动化：我只能修改蓝图输入"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"自动化编辑器只显示蓝图及其输入。您无法更改触发器、条件或动作。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-23",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-23",children:"#"}),"说明"]}),`
`,(0,r.jsx)(s.p,{children:"该自动化是根据蓝图创建的。蓝图定义了它的触发器、条件和动作。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-39",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-39",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"要更改自动化本身，请将其转换为常规自动化："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在自动化编辑器中，选择",(0,r.jsx)(s.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(s.strong,{children:"接管控制"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"结果：会打开自动化的预览。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"是"}),"，然后选择",(0,r.jsx)(s.strong,{children:"保存"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"结果：自动化不再使用蓝图。对蓝图的更改不再应用于它。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-keeps-its-old-entity-id-after-renaming"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化重命名后仍保留旧实体 ID"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsx)(s.p,{children:"您重命名了自动化，但它的实体 ID 仍然是旧的。"}),`
`,(0,r.jsxs)(s.h4,{id:"说明-24",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-24",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/editor/index.html#renaming-an-automation-and-adding-details",children:(0,r.jsx)(s.strong,{children:"重命名"})}),"只更改自动化的名称，而不更改其实体 ID。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-40",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-40",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在自动化编辑器中，选择",(0,r.jsx)(s.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(s.strong,{children:"设置"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"实体 ID"}),"下，输入新的实体 ID，然后选择",(0,r.jsx)(s.strong,{children:"更新"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"如果其他自动化、脚本或仪表盘使用了旧的实体 ID，也请更新它们。Home Assistant 不会替您完成此操作。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"我的自动化没有出现在-ui-中",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的自动化没有出现在-ui-中",children:"#"}),"我的自动化没有出现在 UI 中"]}),`
`,(0,r.jsx)(s.p,{children:"如果新的或现有的自动化没有出现在自动化列表中，请使用本节内容。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"automation-is-missing-from-the-list-of-automations-new-automation-setup-timed-out"})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"自动化列表中缺少自动化：“新自动化设置超时”"}),`
`,(0,r.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,r.jsxs)(s.p,{children:["您在自动化编辑器中或根据蓝图创建了一个自动化，但它没有出现在自动化列表中。保存时，Home Assistant 可能显示了",(0,r.jsx)(s.strong,{children:"新自动化设置超时"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"说明-25",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-25",children:"#"}),"说明"]}),`
`,(0,r.jsxs)(s.p,{children:["您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 不再包含 ",(0,r.jsx)(s.code,{children:"automations.yaml"})," 文件。自动化编辑器将您的自动化保存在 ",(0,r.jsx)(s.code,{children:"automations.yaml"})," 中，而 Home Assistant 只在 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 包含该文件时才会加载它。默认配置包含这一行，但在编辑文件时该行可能被移除了。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-41",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-41",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["这是少数需要编辑 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 的情况之一。UI 中没有相应的设置。"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["打开您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"}),"。如果您之前没有编辑过它，请参阅",(0,r.jsxs)(s.a,{href:"/home-assistant/docs/configuration/index.html#editing-configurationyaml",children:["编辑 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})]}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"将默认配置中的这一行重新添加到文件中："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" !include"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" automations.yaml"})]})})})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/index.html#validating-the-configuration",children:"检查配置"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重新加载"}),"自动化配置，或重启 Home Assistant。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"结果：您的自动化会出现在自动化列表中。如果您在保存自动化时设置了区域、类别或标签，请重新设置。它们未被保存。"}),`
`]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fautomation%2Ftroubleshooting.md"]={toc:[{id:"我的自动化不触发",text:"我的自动化不触发",depth:2},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"描述-4",text:"描述",depth:4},{id:"解决方法-4",text:"解决方法",depth:4},{id:"我的自动化触发了但什么也没发生",text:"我的自动化触发了，但什么也没发生",depth:2},{id:"描述-5",text:"描述",depth:4},{id:"解决方法-5",text:"解决方法",depth:4},{id:"描述-6",text:"描述",depth:4},{id:"解决方法-6",text:"解决方法",depth:4},{id:"描述-7",text:"描述",depth:4},{id:"解决方法-7",text:"解决方法",depth:4},{id:"描述-8",text:"描述",depth:4},{id:"解决方法-8",text:"解决方法",depth:4},{id:"描述-9",text:"描述",depth:4},{id:"解决方法-9",text:"解决方法",depth:4},{id:"症状",text:"症状",depth:4},{id:"描述-10",text:"描述",depth:4},{id:"解决方法-10",text:"解决方法",depth:4},{id:"症状-1",text:"症状",depth:4},{id:"描述-11",text:"描述",depth:4},{id:"解决方法-11",text:"解决方法",depth:4},{id:"我的自动化在更新后停止工作",text:"我的自动化在更新后停止工作",depth:2},{id:"描述-12",text:"描述",depth:4},{id:"解决方法-12",text:"解决方法",depth:4},{id:"描述-13",text:"描述",depth:4},{id:"解决方法-13",text:"解决方法",depth:4},{id:"描述-14",text:"描述",depth:4},{id:"解决方法-14",text:"解决方法",depth:4},{id:"描述-15",text:"描述",depth:4},{id:"解决方法-15",text:"解决方法",depth:4},{id:"我找不到我的设备或按钮作为触发器",text:"我找不到我的设备或按钮作为触发器",depth:2},{id:"说明",text:"说明",depth:4},{id:"解决方法-16",text:"解决方法",depth:4},{id:"说明-1",text:"说明",depth:4},{id:"解决方法-17",text:"解决方法",depth:4},{id:"说明-2",text:"说明",depth:4},{id:"解决方法-18",text:"解决方法",depth:4},{id:"我的等待延迟或至少持续时长未按预期工作",text:"我的“等待”、“延迟”或“至少持续”时长未按预期工作",depth:2},{id:"说明-3",text:"说明",depth:4},{id:"解决方法-19",text:"解决方法",depth:4},{id:"说明-4",text:"说明",depth:4},{id:"解决方法-20",text:"解决方法",depth:4},{id:"说明-5",text:"说明",depth:4},{id:"解决方法-21",text:"解决方法",depth:4},{id:"说明-6",text:"说明",depth:4},{id:"解决方法-22",text:"解决方法",depth:4},{id:"说明-7",text:"说明",depth:4},{id:"解决方法-23",text:"解决方法",depth:4},{id:"我的自动化运行得太频繁或运行了两次",text:"我的自动化运行得太频繁或运行了两次",depth:2},{id:"说明-8",text:"说明",depth:4},{id:"解决方法-24",text:"解决方法",depth:4},{id:"说明-9",text:"说明",depth:4},{id:"解决方法-25",text:"解决方法",depth:4},{id:"说明-10",text:"说明",depth:4},{id:"解决方法-26",text:"解决方法",depth:4},{id:"我在日志中看到已在运行警告",text:"我在日志中看到“已在运行”警告",depth:2},{id:"说明-11",text:"说明",depth:4},{id:"解决方法-27",text:"解决方法",depth:4},{id:"有东西被打开或关闭了但我不知道原因",text:"有东西被打开或关闭了，但我不知道原因",depth:2},{id:"说明-12",text:"说明",depth:4},{id:"解决方法-28",text:"解决方法",depth:4},{id:"说明-13",text:"说明",depth:4},{id:"解决方法-29",text:"解决方法",depth:4},{id:"我的自动化在错误的时间运行",text:"我的自动化在错误的时间运行",depth:2},{id:"description",text:"Description",depth:4},{id:"resolution",text:"Resolution",depth:4},{id:"description-1",text:"Description",depth:4},{id:"resolution-1",text:"Resolution",depth:4},{id:"description-2",text:"Description",depth:4},{id:"resolution-2",text:"Resolution",depth:4},{id:"description-3",text:"Description",depth:4},{id:"resolution-3",text:"Resolution",depth:4},{id:"description-4",text:"Description",depth:4},{id:"resolution-4",text:"Resolution",depth:4},{id:"description-5",text:"Description",depth:4},{id:"resolution-5",text:"Resolution",depth:4},{id:"description-6",text:"Description",depth:4},{id:"resolution-6",text:"Resolution",depth:4},{id:"description-7",text:"Description",depth:4},{id:"resolution-7",text:"Resolution",depth:4},{id:"保存自动化时出现错误",text:"保存自动化时出现错误",depth:2},{id:"description-8",text:"Description",depth:4},{id:"resolution-8",text:"Resolution",depth:4},{id:"description-9",text:"Description",depth:4},{id:"resolution-9",text:"Resolution",depth:4},{id:"description-10",text:"Description",depth:4},{id:"resolution-10",text:"Resolution",depth:4},{id:"论坛上的示例不起作用",text:"论坛上的示例不起作用",depth:2},{id:"description-11",text:"Description",depth:4},{id:"resolution-11",text:"Resolution",depth:4},{id:"description-12",text:"Description",depth:4},{id:"resolution-12",text:"Resolution",depth:4},{id:"description-13",text:"Description",depth:4},{id:"resolution-13",text:"Resolution",depth:4},{id:"我的自动化在手动运行时表现不同",text:"我的自动化在手动运行时表现不同",depth:2},{id:"description-14",text:"Description",depth:4},{id:"resolution-14",text:"Resolution",depth:4},{id:"description-15",text:"Description",depth:4},{id:"resolution-15",text:"Resolution",depth:4},{id:"我条件的表现不符合预期",text:"我条件的表现不符合预期",depth:2},{id:"说明-14",text:"说明",depth:4},{id:"解决方法-30",text:"解决方法",depth:4},{id:"说明-15",text:"说明",depth:4},{id:"解决方法-31",text:"解决方法",depth:4},{id:"说明-16",text:"说明",depth:4},{id:"解决方法-32",text:"解决方法",depth:4},{id:"说明-17",text:"说明",depth:4},{id:"解决方法-33",text:"解决方法",depth:4},{id:"说明-18",text:"说明",depth:4},{id:"解决方法-34",text:"解决方法",depth:4},{id:"说明-19",text:"说明",depth:4},{id:"解决方法-35",text:"解决方法",depth:4},{id:"说明-20",text:"说明",depth:4},{id:"解决方法-36",text:"解决方法",depth:4},{id:"说明-21",text:"说明",depth:4},{id:"解决方法-37",text:"解决方法",depth:4},{id:"我无法编辑删除或重命名我的自动化",text:"我无法编辑、删除或重命名我的自动化",depth:2},{id:"说明-22",text:"说明",depth:4},{id:"解决方法-38",text:"解决方法",depth:4},{id:"说明-23",text:"说明",depth:4},{id:"解决方法-39",text:"解决方法",depth:4},{id:"说明-24",text:"说明",depth:4},{id:"解决方法-40",text:"解决方法",depth:4},{id:"我的自动化没有出现在-ui-中",text:"我的自动化没有出现在 UI 中",depth:2},{id:"说明-25",text:"说明",depth:4},{id:"解决方法-41",text:"解决方法",depth:4}],title:"自动化故障排查",headingTitle:"自动化故障排查",frontmatter:{title:"自动化故障排查",description:"了解自动化为何不触发或不执行、运行两次、在错误的时间运行，或没有按预期执行，以及如何修复。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"了解自动化为何不触发或不执行、运行两次、在错误的时间运行，或没有按预期执行，以及如何修复。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);