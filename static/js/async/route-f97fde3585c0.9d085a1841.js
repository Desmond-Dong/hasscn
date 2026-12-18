"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bqt"],{Fjs(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备",children:"#"}),"设备"]}),`
`,(0,n.jsxs)(e.p,{children:["当设备上发生某些事情时（例如遥控器上的按钮被按下），",(0,n.jsx)(e.strong,{children:"设备"}),"触发器会启动一个自动化。你先选择一个设备，然后选择该设备提供的触发器之一，例如 ",(0,n.jsx)(e.strong,{children:'"打开"被按下'}),"。该列表来自设备的集成，并非每个设备都提供触发器。"]}),`
`,(0,n.jsxs)(e.p,{children:["对于大多数变化，例如门被打开或灯被打开，请改用特定用途的触发器，例如",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/door.opened/index.html",children:"门被打开"}),"或",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/light.turned_on/index.html",children:"灯被打开"}),"。",(0,n.jsx)(e.strong,{children:"设备"}),"触发器用于按钮按下以及其他触发器无法覆盖的事件。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在设备触发器和其他触发器之间选择",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在设备触发器和其他触发器之间选择",children:"#"}),"在设备触发器和其他触发器之间选择"]}),`
`,(0,n.jsxs)(e.p,{children:["对于没有实体的按钮按下和其他事件，请使用",(0,n.jsx)(e.strong,{children:"设备"}),"触发器。"]}),`
`,(0,n.jsxs)(e.p,{children:["对于其他触发器也能覆盖的变化，请改用那些触发器，例如",(0,n.jsx)(e.strong,{children:"门被打开"}),"或",(0,n.jsx)(e.strong,{children:"温度越过阈值"}),"。它们更易于设置和阅读。如果你以实体或区域为目标而不是设备，它们也更容易在 YAML 中共享，并且在你更换设备后仍能继续工作，只要新实体获得相同的实体 ID 或位于同一区域。"]}),`
`,(0,n.jsxs)(e.h2,{id:"设备触发器与其他触发器的区别",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备触发器与其他触发器的区别",children:"#"}),"设备触发器与其他触发器的区别"]}),`
`,(0,n.jsxs)(e.p,{children:["大多数触发器以你想要响应的内容命名，例如",(0,n.jsx)(e.strong,{children:"门被打开"}),"。",(0,n.jsx)(e.strong,{children:"设备"}),"触发器从设备出发，显示其集成（integration）为它提供的触发器。它们分为两类："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"其中许多响应特定用途的触发器也能覆盖的变化，例如灯被打开。对于这些情况，请改用特定用途的触发器。"}),`
`,(0,n.jsxs)(e.li,{children:["某些设备（例如一些 Zigbee 遥控器）在没有实体的情况下报告按钮按下。",(0,n.jsx)(e.strong,{children:"设备"}),"触发器是唯一列出这些按钮按下的触发器，因此你可以选择它们。否则，你需要在",(0,n.jsx)(e.strong,{children:"收到手动事件"}),"触发器中自己输入事件详情。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"从设备出发的两种方式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从设备出发的两种方式",children:"#"}),"从设备出发的两种方式"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"添加触发器"}),"对话框有两个选项卡：",(0,n.jsx)(e.strong,{children:"按类型"}),"和",(0,n.jsx)(e.strong,{children:"按目标"}),"。两者都可以让你从设备出发，但只有",(0,n.jsx)(e.strong,{children:"按类型"}),"能让你得到一个",(0,n.jsx)(e.strong,{children:"设备"}),"触发器。步骤见",(0,n.jsx)(e.a,{href:"#adding-the-device-trigger-to-an-automation",children:"将设备触发器添加到自动化"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在",(0,n.jsx)(e.strong,{children:"按目标"}),"下，你可以选择一个设备，然后从适用于其实体的触发器中进行选择。你会得到一个触发器，例如",(0,n.jsx)(e.strong,{children:"门被打开"}),"，以该设备为目标。它不是",(0,n.jsx)(e.strong,{children:"设备"}),"触发器。"]}),`
`,(0,n.jsxs)(e.p,{children:["这两个列表中通常都有响应相同事情的触发器，例如",(0,n.jsx)(e.strong,{children:"门被打开"}),"和",(0,n.jsx)(e.strong,{children:"前门被打开"}),"。没有实体的按钮按下只会出现在",(0,n.jsx)(e.strong,{children:"设备"}),"触发器中。"]}),`
`,(0,n.jsxs)(e.p,{children:["要区分它们，请看名称。许多",(0,n.jsx)(e.strong,{children:"设备"}),"触发器包含你的实体名称，例如",(0,n.jsx)(e.strong,{children:"前门被打开"}),"。其他触发器则有一个通用名称，例如",(0,n.jsx)(e.strong,{children:"门被打开"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsxs)(e.h3,{id:"将设备触发器添加到自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将设备触发器添加到自动化",children:"#"}),"将设备触发器添加到自动化"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开一个现有的自动化，或选择",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"当"}),"部分，选择",(0,n.jsx)(e.strong,{children:"添加触发器"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"按类型"}),"。在",(0,n.jsx)(e.strong,{children:"通用"}),"下，选择",(0,n.jsx)(e.strong,{children:"设备"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["你也可以搜索",(0,n.jsx)(e.strong,{children:"设备"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"设备"}),"下，选择你想要监视的设备。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"触发器"}),`下，选择什么应该启动自动化。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["某些触发器会显示更多选项，例如",(0,n.jsx)(e.strong,{children:"持续时间"}),"、",(0,n.jsx)(e.strong,{children:"高于"}),"或",(0,n.jsx)(e.strong,{children:"低于"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Device"})}),"（必需）：要监视的设备。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Trigger"})}),"（必需）：什么应该启动自动化。列表显示该设备提供的触发器，例如",(0,n.jsx)(e.strong,{children:"客厅灯被打开"}),"或",(0,n.jsx)(e.strong,{children:'"打开"被按下'}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Duration"})}),"（可选）：仅适用于某些触发器，例如灯被打开或关闭。触发器仅在设备保持新状态达到该时长后才响应。默认情况下，触发器立即响应。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Above"})}),"（可选）：仅适用于某些触发器，例如传感器数值。当数值升高于此数字时触发器响应。对于传感器，至少设置",(0,n.jsx)(e.strong,{children:"高于"}),"或",(0,n.jsx)(e.strong,{children:"低于"}),"之一。无默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Below"})}),"（可选）：仅适用于某些触发器，例如传感器数值。当数值低于此数字时触发器响应。对于传感器，至少设置",(0,n.jsx)(e.strong,{children:"高于"}),"或",(0,n.jsx)(e.strong,{children:"低于"}),"之一。无默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"From"})}),"（可选）：仅适用于某些触发器，例如选择实体（select entity）上的选项更改。要从中更改的状态。如果留空，触发器会响应来自任何状态的更改。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"To"})}),"（可选）：仅适用于某些触发器。要响应的新状态，例如",(0,n.jsx)(e.strong,{children:"制热"}),"。对于某些触发器（例如",(0,n.jsx)(e.strong,{children:"恒温器 HVAC 模式更改"}),"）为必填。对于其他触发器（例如选择实体上的选项更改）为可选。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Zone"})}),"（可选）：仅适用于某些触发器，例如",(0,n.jsx)(e.strong,{children:"手机进入地理区域"}),"。对于这些触发器为必填。要监视的地理区域。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#device-triggers",children:"模板中的触发器数据"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，使用 ",(0,n.jsx)(e.code,{children:"trigger: device"}),"。",(0,n.jsx)(e.strong,{children:"设备"}),"触发器通过内部 ID（而不是名称）来引用设备，通常还有实体。获取 YAML 的最简单方法是先在编辑器中创建触发器。然后，在该触发器上，选择",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"在 YAML 中编辑"}),"。一个基本示例如下所示："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  device_id: 3f6a9c2e1b4d7f8a0c5e2b9d6a3f1c7e"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  entity_id: 7c1e4a9b2d5f8e3a6c0b9d2f5a8e1c4b"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  domain: light"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  type: turned_on"})})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"当该设备的灯被打开时，此触发器会响应。"}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，这些选项有不同的名称。",(0,n.jsx)(e.strong,{children:"设备"}),"变为 ",(0,n.jsx)(e.code,{children:"device_id"}),"。你选择的",(0,n.jsx)(e.strong,{children:"触发器"}),"变为 ",(0,n.jsx)(e.code,{children:"domain"}),"、",(0,n.jsx)(e.code,{children:"type"}),"，以及（取决于触发器）",(0,n.jsx)(e.code,{children:"entity_id"})," 或 ",(0,n.jsx)(e.code,{children:"subtype"}),"。",(0,n.jsx)(e.strong,{children:"持续时间"}),"、",(0,n.jsx)(e.strong,{children:"高于"}),"、",(0,n.jsx)(e.strong,{children:"低于"}),"、",(0,n.jsx)(e.strong,{children:"从"}),"、",(0,n.jsx)(e.strong,{children:"到"}),"和",(0,n.jsx)(e.strong,{children:"地理区域"}),"分别变为 ",(0,n.jsx)(e.code,{children:"for"}),"、",(0,n.jsx)(e.code,{children:"above"}),"、",(0,n.jsx)(e.code,{children:"below"}),"、",(0,n.jsx)(e.code,{children:"from"}),"、",(0,n.jsx)(e.code,{children:"to"})," 和 ",(0,n.jsx)(e.code,{children:"zone"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["以下列表显示了常见选项。某些集成会添加自己的选项。例如，某些 Z-Wave 触发器还需要 ",(0,n.jsx)(e.code,{children:"command_class"}),"。要获取你的设备的确切选项，请在编辑器中创建触发器并复制其 YAML。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"trigger"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，必需）：触发器类型。对于此触发器，使用 ",(0,n.jsx)(e.code,{children:"device"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"device_id"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，必需）：要监视的设备的 ID。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"domain"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，必需）：提供该触发器的集成或实体域（domain），例如 ",(0,n.jsx)(e.code,{children:"light"}),"、",(0,n.jsx)(e.code,{children:"sensor"})," 或 ",(0,n.jsx)(e.code,{children:"zha"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"type"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，必需）：什么应该启动自动化，例如 ",(0,n.jsx)(e.code,{children:"turned_on"}),"、",(0,n.jsx)(e.code,{children:"turned_off"})," 或 ",(0,n.jsx)(e.code,{children:"remote_button_short_press"}),"。可用类型取决于域和设备。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"entity_id"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：基于实体的触发器为必填。要监视的设备的实体。编辑器存储实体的内部 ID。实体 ID（例如 ",(0,n.jsx)(e.code,{children:"light.living_room"}),"）也可以。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"subtype"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：仅适用于某些触发器。进一步细化类型，例如按下了哪个按钮。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"for"})}),"（",(0,n.jsx)(e.code,{children:"map"}),"，可选）：仅适用于某些触发器。设备必须在新状态中保持多长时间，触发器才会响应。使用带有 ",(0,n.jsx)(e.code,{children:"days"}),"、",(0,n.jsx)(e.code,{children:"hours"}),"、",(0,n.jsx)(e.code,{children:"minutes"}),"、",(0,n.jsx)(e.code,{children:"seconds"})," 或 ",(0,n.jsx)(e.code,{children:"milliseconds"})," 的映射，例如 ",(0,n.jsx)(e.code,{children:"minutes: 30"}),"。时间字符串（例如 ",(0,n.jsx)(e.code,{children:'"00:30:00"'}),"）在这里不起作用。默认情况下，触发器立即响应。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"above"})}),"（",(0,n.jsx)(e.code,{children:"float"}),"，可选）：仅适用于某些触发器。当数值升高于此数字时触发器响应。对于传感器，至少设置 ",(0,n.jsx)(e.code,{children:"above"})," 或 ",(0,n.jsx)(e.code,{children:"below"})," 之一。无默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"below"})}),"（",(0,n.jsx)(e.code,{children:"float"}),"，可选）：仅适用于某些触发器。当数值低于此数字时触发器响应。对于传感器，至少设置 ",(0,n.jsx)(e.code,{children:"above"})," 或 ",(0,n.jsx)(e.code,{children:"below"})," 之一。无默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"from"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：仅适用于某些触发器，例如选择实体上的选项更改。要从中更改的状态。如果省略，触发器会响应来自任何状态的更改。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"to"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：仅适用于某些触发器。要响应的新状态，例如 ",(0,n.jsx)(e.code,{children:"heat"}),"。对于某些触发器（例如恒温器上的 HVAC 模式更改）为必填。对于其他触发器（例如选择实体上的选项更改）为可选。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"zone"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：仅适用于某些触发器，例如设备追踪器进入或离开地理区域。对于这些触发器为必填。地理区域的实体 ID，例如 ",(0,n.jsx)(e.code,{children:"zone.home"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"值得了解",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值得了解",children:"#"}),"值得了解"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"当你在编辑器中创建触发器时，它使用内部 ID，因此你可以重命名设备或更改实体 ID 而无需编辑触发器。更改实体 ID 后，请重启 Home Assistant 或 reload 你的自动化。之后触发器会自动获取新的实体 ID。"}),`
`,(0,n.jsxs)(e.li,{children:["如果你在 YAML 中写入了实体 ID（例如 ",(0,n.jsx)(e.code,{children:"light.living_room"}),"），则在该实体 ID 更改时需要更新触发器。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果你移除了设备（例如，因为你用新的物理设备替换了它），自动化将停止工作。在下次重启或重新加载后，",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 会显示该自动化设置失败，并带有 ",(0,n.jsx)(e.code,{children:"Unknown device"})," 错误。如果你只移除了实体，则错误为 ",(0,n.jsx)(e.code,{children:"Unknown entity"}),"。如果你在 YAML 中写入了实体 ID（例如 ",(0,n.jsx)(e.code,{children:"light.living_room"}),"），则不会显示错误。触发器保持设置状态，但在你更新它之前不会响应。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于已移除的设备，编辑器会显示",(0,n.jsx)(e.strong,{children:"编辑器不适用于未知设备"}),"。要修复自动化，请删除该触发器并使用新设备重新添加。"]}),`
`,(0,n.jsxs)(e.li,{children:["这与 Home Assistant 用一个或多个新设备替换设备的情况不同，例如，当它将一个设备按集成拆分为多个设备时。在这种情况下，触发器会继续工作。对于由集成提供的触发器（例如遥控器上的按钮按下），Home Assistant 使用该集成的替换设备。对于其他触发器（例如灯被打开），Home Assistant 继续使用旧设备。编辑器仍会打开，并在",(0,n.jsx)(e.strong,{children:"设备"}),"下显示哪个设备替换了旧设备。选择该设备并保存是可选的。它将触发器更新为直接引用新设备。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果你使用",(0,n.jsx)(e.strong,{children:"持续时间"}),"（",(0,n.jsx)(e.code,{children:"for"}),"）选项，重启或重新加载会取消正在运行的计时器。触发器仅在设备再次更改为新状态并保持完整持续时间后才会响应。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己试试看",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己试试看",children:"#"}),"自己试试看"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新自动化，并添加此触发器。保存自动化。然后执行你在",(0,n.jsx)(e.strong,{children:"触发器"}),"下选择的操作，例如按下遥控器上的按钮，以查看触发器的响应。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化用遥控器按钮打开灯",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化用遥控器按钮打开灯",children:"#"}),"自动化：用遥控器按钮打开灯"]}),`
`,(0,n.jsx)(e.p,{children:'当你按下 Zigbee 遥控器上的"打开"按钮时，此自动化会打开客厅的灯。'}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：设备
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备"}),"：客厅遥控器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),'："打开"被按下']}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：打开灯
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅（区域）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"遥控按钮的 YAML 示例"}),`
`,`
`,`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on living room lights with the remote"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      device_id: 5b8e1d4a7c0f3e6b9d2a5c8f1e4b7d0a"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      domain: zha"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      type: remote_button_short_press"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      subtype: turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        area_id: living_room"})})]})})}),`
`]}),`
`,`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化用长按关闭一个楼层的所有灯",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化用长按关闭一个楼层的所有灯",children:"#"}),"自动化：用长按关闭一个楼层的所有灯"]}),`
`,(0,n.jsx)(e.p,{children:'当你按住 Zigbee 遥控器上的"关闭"按钮时，此自动化会关闭一楼的所有灯。'}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：设备
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备"}),"：客厅遥控器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),'："关闭"被持续按下']}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：关闭灯
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：一楼（楼层）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"长按的 YAML 示例"}),`
`,`
`,`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the ground floor lights with the remote"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      device_id: 5b8e1d4a7c0f3e6b9d2a5c8f1e4b7d0a"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      domain: zha"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      type: remote_button_long_press"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      subtype: turn_off"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_off"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        floor_id: ground_floor"})})]})})}),`
`]}),`
`,`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,n.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,n.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/state/index.html",children:"状态已更改"}),"：当状态或某个属性发生更改时触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/numeric_state/index.html",children:"数值状态越过阈值"}),"：当数值越过阈值时触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/event/index.html",children:"收到手动事件"}),"：当 Home Assistant 事件总线上触发某个事件时触发。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fdevice.md"]={toc:[{id:"在设备触发器和其他触发器之间选择",text:"在设备触发器和其他触发器之间选择",depth:2},{id:"设备触发器与其他触发器的区别",text:"设备触发器与其他触发器的区别",depth:2},{id:"从设备出发的两种方式",text:"从设备出发的两种方式",depth:2},{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"将设备触发器添加到自动化",text:"将设备触发器添加到自动化",depth:3},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"值得了解",text:"值得了解",depth:2},{id:"自己试试看",text:"自己试试看",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化用遥控器按钮打开灯",text:"自动化：用遥控器按钮打开灯",depth:3},{id:"自动化用长按关闭一个楼层的所有灯",text:"自动化：用长按关闭一个楼层的所有灯",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"设备",headingTitle:"设备",frontmatter:{title:"设备",trigger:"device",domain:"device_automation",description:"当设备上发生某些事情时触发，例如遥控器上的按钮被按下。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["state","numeric_state","event"],search:!1},description:"当设备上发生某些事情时触发，例如遥控器上的按钮被按下。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:c})}}]);