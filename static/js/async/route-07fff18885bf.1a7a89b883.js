"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["a95"],{wq4(s,i,e){e.N(i);var n=e.r("X1"),r=e.r("l");function l(s){let i={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(i.h1,{id:"理解自动化",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#理解自动化",children:"#"}),"理解自动化"]}),`
`,(0,n.jsx)(i.p,{children:"所有 自动化 都至少由一个 触发器 和一个 动作 组成，还可以选择性地加上一个 条件。以这个自动化为例："}),`
`,(0,n.jsxs)(i.blockquote,{children:[`
`,(0,n.jsx)(i.p,{children:"当 Paulus 回到家且时间已在日落之后，打开客厅的灯。"}),`
`]}),`
`,(0,n.jsxs)(i.h2,{id:"自动化的组成部分",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化的组成部分",children:"#"}),"自动化的组成部分"]}),`
`,(0,n.jsx)(i.p,{children:"上面这个自动化示例包含以下三个部分："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(i.code,{children:[(0,n.jsx)(i.span,{className:"line",children:(0,n.jsx)(i.span,{children:"(trigger part)    When Paulus enters home"})}),`
`,(0,n.jsx)(i.span,{className:"line",children:(0,n.jsx)(i.span,{children:"(condition part)  and it is after sunset"})}),`
`,(0,n.jsx)(i.span,{className:"line",children:(0,n.jsx)(i.span,{children:"(action part)     turn on the lights in the living room"})})]})})}),`
`,(0,n.jsxs)(i.h3,{id:"触发器部分",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器部分",children:"#"}),"触发器部分"]}),`
`,(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/trigger/index.html",children:"触发器"}),"属于自动化的第一部分。当触发器部分被验证通过时，自动化就会启动。"]}),`
`,(0,n.jsxs)(i.h3,{id:"条件部分",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件部分",children:"#"}),"条件部分"]}),`
`,(0,n.jsxs)(i.p,{children:["自动化的第二部分是",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/condition/index.html",children:"条件"}),"。如果条件被验证通过，动作部分就会执行。在上面这个自动化示例中，只有在太阳已经落山的情况下，客厅的灯才会打开。如果 Paulus 在日落之前回到家，那么之后太阳落山时什么也不会发生。关于原因以及如何同时覆盖这两种情况，请参阅",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/how-automations-react-to-changes/index.html#when-two-things-must-both-be-true",children:"自动化如何响应变化"}),"。"]}),`
`,(0,n.jsxs)(i.h3,{id:"动作部分",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作部分",children:"#"}),"动作部分"]}),`
`,(0,n.jsxs)(i.p,{children:["自动化的最后一部分是",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/action/index.html",children:"动作"}),"。只有当触发器和条件部分都满足时，动作部分才会执行。动作的一些示例包括：打开一盏灯、设置恒温器的温度或激活一个场景。"]}),`
`,(0,n.jsxs)(i.h2,{id:"创建自动化",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建自动化",children:"#"}),"创建自动化"]}),`
`,(0,n.jsx)(i.p,{children:"既然你已经初步了解了可以实现的功能，现在是时候动手创建你的第一个自动化了。"}),`
`,(0,n.jsxs)(i.p,{children:["默认情况下，可以使用可视化编辑器（可用的",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/editor/index.html",children:"自动化编辑器"}),"之一）来创建自动化。你可以按照以下步骤在 UI 的可视化编辑器中创建自动化。"]}),`
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["前往 ",(0,n.jsx)(i.strong,{children:"设置"})," > ",(0,n.jsx)(i.strong,{children:"自动化与场景"}),"。"]}),`
`,(0,n.jsxs)(i.li,{children:["在右下角，选择 ",(0,n.jsx)(i.strong,{children:"创建自动化"})," > ",(0,n.jsx)(i.strong,{children:"创建新自动化"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(i.h3,{id:"添加触发器",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加触发器",children:"#"}),"添加触发器"]}),`
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"当"})," 部分，选择 ",(0,n.jsx)(i.strong,{children:"添加触发器"}),"。"]}),`
`,(0,n.jsxs)(i.li,{children:[`现在你可以执行以下操作之一：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[`选择一个目标，然后选择一个触发器。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"按目标"}),` 下，选择你想要应用触发器的实体、设备或服务。你可以通过以下方式找到可用的实体、设备或服务列表：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["按家中区域，在 ",(0,n.jsx)(i.strong,{children:"家"})," 部分中。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"实体"}),"、",(0,n.jsx)(i.strong,{children:"设备"})," 和 ",(0,n.jsx)(i.strong,{children:"服务"}),"，在 ",(0,n.jsx)(i.strong,{children:"未分配"})," 部分中。"]}),`
`,(0,n.jsxs)(i.li,{children:["你之前创建的标签，在 ",(0,n.jsx)(i.strong,{children:"标签"})," 部分中。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["对于该目标，你可以在右侧看到可用的触发器。在所需的触发器上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`选择一个触发器。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["选择 ",(0,n.jsx)(i.strong,{children:"按类型"}),"，然后从左侧列表中选择触发器类型。"]}),`
`,(0,n.jsxs)(i.li,{children:["在列出的触发器中，在你选择的那个上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`搜索触发器或目标，然后选择一个触发器。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:[`在搜索框中输入以下之一的名称：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"一个目标：实体、设备或服务。"}),`
`,(0,n.jsx)(i.li,{children:"一组目标：区域或标签。"}),`
`,(0,n.jsx)(i.li,{children:"一个触发器。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["在列出的结果中，在所需的触发器上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`在右侧窗口中，根据所选触发器的不同，你会看到不同的选项。例如，你可能会看到以下选项：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["要选择触发器监控的对象，请选择 ",(0,n.jsx)(i.strong,{children:"添加目标"}),"。要了解哪些实体属于某个目标，请参阅",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),`。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:[`执行以下操作之一：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"选择一个实体、设备或服务，以监控特定的一个。"}),`
`,(0,n.jsx)(i.li,{children:"选择某个区域、楼层或带有特定标签的实体、设备或服务，以监控一组。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["你可以再次选择 ",(0,n.jsx)(i.strong,{children:"添加目标"})," 来添加更多目标。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"触发时机"}),` 下，如果你监控多个目标，可以决定自动化何时启动：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"每个"}),"：每当其中一个目标发生触发器所响应的变化时，例如，每当其中一盏灯打开时。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"第一个"}),"：其中一个目标第一次发生该变化时。只有在所有目标都不再处于该状态之后，触发器才会再次响应。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"全部"}),"：当所有目标都发生了该变化时，例如，当最后一盏灯打开时。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["选择 ",(0,n.jsx)(i.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(i.h3,{id:"添加条件",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加条件",children:"#"}),"添加条件"]}),`
`,(0,n.jsx)(i.p,{children:"请注意，创建自动化并不需要添加条件。"}),`
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"并且如果"})," 部分，选择 ",(0,n.jsx)(i.strong,{children:"添加条件"}),"。"]}),`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"块"}),` 下，你有以下选项：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["如果你想确保某个条件不被验证通过时自动化才运行，请在 ",(0,n.jsx)(i.strong,{children:"非"})," 块上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`,(0,n.jsxs)(i.li,{children:[`如果你要添加多个条件，可以选择：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"且"})," 块，确保所有条件都被验证通过时自动化才运行。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"或"})," 块，确保至少一个条件被验证通过时自动化就运行。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["再次选择 ",(0,n.jsx)(i.strong,{children:"添加条件"}),`，现在你可以：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[`选择一个目标，然后选择一个条件。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"按目标"}),` 下，选择你想要应用条件的实体、设备或服务。你可以通过以下方式找到可用的实体、设备或服务列表：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["按家中区域，在 ",(0,n.jsx)(i.strong,{children:"家"})," 部分中。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"实体"}),"、",(0,n.jsx)(i.strong,{children:"设备"})," 和 ",(0,n.jsx)(i.strong,{children:"服务"}),"，在 ",(0,n.jsx)(i.strong,{children:"未分配"})," 部分中。"]}),`
`,(0,n.jsxs)(i.li,{children:["你之前创建的标签，在 ",(0,n.jsx)(i.strong,{children:"标签"})," 部分中。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["对于该目标，你可以在右侧看到可用的条件。在所需的条件上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`选择一个条件。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["选择 ",(0,n.jsx)(i.strong,{children:"按类型"}),"，然后从左侧列表中选择条件类型。"]}),`
`,(0,n.jsxs)(i.li,{children:["在列出的条件中，在你选择的那个上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`搜索条件或目标，然后选择一个条件。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:[`在搜索框中输入以下之一的名称：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"一个目标：实体、设备或服务。"}),`
`,(0,n.jsx)(i.li,{children:"一组目标：区域或标签。"}),`
`,(0,n.jsx)(i.li,{children:"一个条件。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["在列出的结果中，在所需的条件上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["在右侧窗口中，根据所选条件的不同，你会看到不同的选项。要选择条件检查的对象，请选择 ",(0,n.jsx)(i.strong,{children:"添加目标"}),"。要了解哪些实体属于某个目标，请参阅",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),`。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:[`执行以下操作之一：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"选择一个实体、设备或服务，以检查特定的一个。"}),`
`,(0,n.jsx)(i.li,{children:"选择某个区域、楼层或带有特定标签的实体、设备或服务，以检查一组。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["你可以再次选择 ",(0,n.jsx)(i.strong,{children:"添加目标"})," 来添加另一个目标。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["选择 ",(0,n.jsx)(i.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(i.h3,{id:"添加动作",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加动作",children:"#"}),"添加动作"]}),`
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"然后执行"})," 部分，选择 ",(0,n.jsx)(i.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"块"}),` 下，你有许多选项，例如可以：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"为特定动作设置条件。"}),`
`,(0,n.jsx)(i.li,{children:"定义一系列动作的执行方式。"}),`
`,(0,n.jsx)(i.li,{children:"等待触发器或模板来运行一系列动作。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`现在你可以执行以下操作之一：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[`选择一个目标，然后选择一个动作。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["在 ",(0,n.jsx)(i.strong,{children:"按目标"}),` 下，选择你想要应用动作的实体、设备或服务。你可以通过以下方式找到可用的实体、设备或服务列表：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["按家中区域，在 ",(0,n.jsx)(i.strong,{children:"家"})," 部分中。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"实体"}),"、",(0,n.jsx)(i.strong,{children:"设备"})," 和 ",(0,n.jsx)(i.strong,{children:"服务"}),"，在 ",(0,n.jsx)(i.strong,{children:"未分配"})," 部分中。"]}),`
`,(0,n.jsxs)(i.li,{children:["你之前创建的标签，在 ",(0,n.jsx)(i.strong,{children:"标签"})," 部分中。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["对于该目标，你可以在右侧看到可用的动作。在所需的动作上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`选择一个动作。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["选择 ",(0,n.jsx)(i.strong,{children:"按类型"}),"，然后从左侧列表中选择动作类型。"]}),`
`,(0,n.jsxs)(i.li,{children:["在列出的动作中，在你选择的那个上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`搜索动作或目标，然后选择一个动作。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:[`在搜索框中输入以下之一的名称：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"一个目标：实体、设备或服务。"}),`
`,(0,n.jsx)(i.li,{children:"一组目标：区域或标签。"}),`
`,(0,n.jsx)(i.li,{children:"一个动作。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["在列出的结果中，在所需的动作上选择 ",(0,n.jsx)(i.strong,{children:"+"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["在右侧窗口中，根据所选动作的不同，你会看到不同的选项。要选择动作控制的对象，请选择 ",(0,n.jsx)(i.strong,{children:"添加目标"}),"。要了解哪些实体属于某个目标，请参阅",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),`。
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:[`执行以下操作之一：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"选择一个实体、设备或服务，以控制特定的一个。"}),`
`,(0,n.jsx)(i.li,{children:"选择某个区域、楼层或带有特定标签的实体、设备或服务，以控制一组。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["你可以再次选择 ",(0,n.jsx)(i.strong,{children:"添加目标"})," 来添加另一个目标。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["选择 ",(0,n.jsx)(i.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(i.h2,{id:"作为实体的自动化",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#作为实体的自动化",children:"#"}),"作为实体的自动化"]}),`
`,(0,n.jsxs)(i.p,{children:["每个自动化也是一个 实体，其实体 ID 类似于 ",(0,n.jsx)(i.code,{children:"automation.turn_on_porch_light"}),"。自动化实体与其他所有实体一起列在 ",(0,n.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(i.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 下。与其他实体一样，你可以在仪表盘上显示自动化实体，或在其他自动化和 脚本 中使用它。"]}),`
`,(0,n.jsxs)(i.h3,{id:"自动化状态",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化状态",children:"#"}),"自动化状态"]}),`
`,(0,n.jsx)(i.p,{children:"状态 显示自动化是否已启用。它并不显示自动化当前是否正在运行。每个条目显示你在 Home Assistant 界面中看到的标签，后面是 Home Assistant 存储的状态。如果你编写 模板 或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"On"}),"（",(0,n.jsx)(i.code,{children:"on"}),"）：自动化已启用。它会响应其 触发器。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Off"}),"（",(0,n.jsx)(i.code,{children:"off"}),"）：自动化已禁用。它会忽略其触发器。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Unavailable"}),"（",(0,n.jsx)(i.code,{children:"unavailable"}),"）：自动化的配置无效，因此 Home Assistant 无法设置它。详情请参阅",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html#automation-is-unavailable-after-an-update-automation-is-unavailable-or-failed-to-set-up",children:"更新后自动化不可用"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["当 Home Assistant 重启时，每个自动化会保持其开启或关闭状态，除非它在 YAML 中设置了",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/yaml/index.html#automation-initial-state",children:"初始状态"}),"。"]}),`
`,(0,n.jsxs)(i.h3,{id:"自动化属性",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化属性",children:"#"}),"自动化属性"]}),`
`,(0,n.jsx)(i.p,{children:"属性可以告诉你关于自动化的更多信息，例如它上次运行的时间，或者它当前是否正在运行。你可以使用它们来检查一个自动化而无需打开它，或者让另一个自动化依赖于它。"}),`
`,(0,n.jsx)(i.p,{children:"你可以在不同的地方查看和使用这些属性："}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["在实体列表或仪表盘上，选择自动化实体，然后选择 ",(0,n.jsx)(i.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(i.strong,{children:"详情"}),"。"]}),`
`,(0,n.jsxs)(i.li,{children:["在自动化或脚本中，在 ",(0,n.jsx)(i.strong,{children:"状态"})," 触发器或条件的 ",(0,n.jsx)(i.strong,{children:"属性"})," 字段中选择一个属性。"]}),`
`,(0,n.jsxs)(i.li,{children:["在模板中，使用 ",(0,n.jsx)(i.code,{children:"state_attr()"}),"。例如，",(0,n.jsx)(i.code,{children:"state_attr('automation.turn_on_porch_light', 'last_triggered')"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["自动化具有以下自动化专属属性。",(0,n.jsx)(i.strong,{children:"最大同时运行数"})," 和 ",(0,n.jsx)(i.strong,{children:"ID"})," 仅在某些情况下存在，如列表中所述。如果自动化不可用，",(0,n.jsx)(i.strong,{children:"ID"})," 是它唯一可能拥有的自动化专属属性。"]}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"上次触发时间"}),"（",(0,n.jsx)(i.code,{children:"last_triggered"}),`）：自动化在其 条件 被满足或跳过之后，上次被触发的时间。如果条件阻止了自动化运行，或运行模式不允许再次运行，此时间不会改变。
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"用于检查自动化上次被触发的时间，或防止另一个自动化过快地再次响应。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"正在运行的自动化"}),"（",(0,n.jsx)(i.code,{children:"current"}),"）：当前有多少个自动化运行实例。在 ",(0,n.jsx)(i.strong,{children:"队列"})," 模式下，这包括在队列中等待的运行实例。通常，此值为 ",(0,n.jsx)(i.code,{children:"0"}),`。
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"用于等待自动化完成，或在它仍在运行时跳过某些操作。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"运行模式"}),"（",(0,n.jsx)(i.code,{children:"mode"}),"）：当自动化仍在运行时触发器响应会发生什么：",(0,n.jsx)(i.strong,{children:"Single"}),"、",(0,n.jsx)(i.strong,{children:"Restart"}),"、",(0,n.jsx)(i.strong,{children:"Queued"})," 或 ",(0,n.jsx)(i.strong,{children:"Parallel"}),"。详情请参阅",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/modes/index.html",children:"自动化模式"}),"。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"最大同时运行数"}),"（",(0,n.jsx)(i.code,{children:"max"}),"）：同时可以有多少个运行实例，包括正在等待的运行实例。只有处于 ",(0,n.jsx)(i.strong,{children:"Queued"})," 或 ",(0,n.jsx)(i.strong,{children:"Parallel"}),` 模式的自动化才具有此属性。
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["当 ",(0,n.jsx)(i.strong,{children:"正在运行的自动化"})," 达到此数字时，下次触发器响应时不会添加新的运行实例。详情请参阅",(0,n.jsx)(i.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html#i-see-an-already-running-warning-in-the-logs",children:'我在日志中看到 "Already running" 警告'}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"ID"}),"（",(0,n.jsx)(i.code,{children:"id"}),"）：自动化的唯一 ID。它将实体与自动化的配置关联起来。在编辑器中创建的自动化总是有一个 ID。YAML 中的自动化只有在你设置了 ",(0,n.jsx)(i.code,{children:"id"})," 时才有。"]}),`
`]}),`
`,(0,n.jsxs)(i.h3,{id:"自动化的动作",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化的动作",children:"#"}),"自动化的动作"]}),`
`,(0,n.jsx)(i.p,{children:"要从另一个自动化或脚本中控制一个自动化，请使用这些 动作："}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.a,{href:"/home-assistant/actions/automation.turn_on/index.html",children:"打开自动化"}),"：将状态设置为 ",(0,n.jsx)(i.strong,{children:"On"}),"。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.a,{href:"/home-assistant/actions/automation.turn_off/index.html",children:"关闭自动化"}),"：将状态设置为 ",(0,n.jsx)(i.strong,{children:"Off"}),"。默认情况下，它还会停止正在运行的动作。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.a,{href:"/home-assistant/actions/automation.toggle/index.html",children:"切换自动化"}),"：在 ",(0,n.jsx)(i.strong,{children:"On"})," 和 ",(0,n.jsx)(i.strong,{children:"Off"})," 之间切换状态。"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.a,{href:"/home-assistant/actions/automation.trigger/index.html",children:"触发自动化"}),"：立即运行动作，而无需等待触发器。默认情况下，它会跳过条件。"]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...r.R(),...s.components};return i?(0,n.jsx)(i,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fautomation%2Fbasics.md"]={toc:[{id:"自动化的组成部分",text:"自动化的组成部分",depth:2},{id:"触发器部分",text:"触发器部分",depth:3},{id:"条件部分",text:"条件部分",depth:3},{id:"动作部分",text:"动作部分",depth:3},{id:"创建自动化",text:"创建自动化",depth:2},{id:"添加触发器",text:"添加触发器",depth:3},{id:"添加条件",text:"添加条件",depth:3},{id:"添加动作",text:"添加动作",depth:3},{id:"作为实体的自动化",text:"作为实体的自动化",depth:2},{id:"自动化状态",text:"自动化状态",depth:3},{id:"自动化属性",text:"自动化属性",depth:3},{id:"自动化的动作",text:"自动化的动作",depth:3}],title:"理解自动化",headingTitle:"理解自动化",frontmatter:{title:"理解自动化",description:"解析自动化由哪些部分组成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"解析自动化由哪些部分组成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(i,{},{default:d})}}]);