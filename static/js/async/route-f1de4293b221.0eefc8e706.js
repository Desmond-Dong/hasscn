"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1hv"],{gq(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l");function h(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景",children:"#"}),"场景"]}),`
`,(0,r.jsx)(e.p,{children:"场景 会存储您希望多个设备处于的状态，并在您激活它时一步将这些状态重新应用。例如，“电影之夜”场景可以调暗客厅灯光、关闭百叶窗并打开电视。"}),`
`,(0,r.jsxs)(e.h2,{id:"何时使用场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#何时使用场景",children:"#"}),"何时使用场景"]}),`
`,(0,r.jsx)(e.p,{children:"当多个设备需要一起进入特定状态，并且您希望多次使用该状态时，可以使用场景。例如，您可以从仪表盘上的按钮、通过 Assist、或在晚上的自动化中激活同一个场景。"}),`
`,(0,r.jsxs)(e.p,{children:["如果这些状态只需要在一个自动化中使用，则不需要保存的场景。",(0,r.jsx)(e.a,{href:"/home-assistant/actions/scene.apply/index.html",children:(0,r.jsx)(e.strong,{children:"应用场景"})}),"动作会直接设置这些状态。有关在场景、脚本和自动化之间如何选择的帮助，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/which-tool-to-use/index.html",children:"该使用哪种工具"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"场景的工作原理",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景的工作原理",children:"#"}),"场景的工作原理"]}),`
`,(0,r.jsx)(e.p,{children:"场景只设置状态。它不运行步骤，也不记住之前发生了什么。激活场景意味着 Home Assistant 一次性应用其状态。场景之后不会保持激活状态，因此没有需要停用的东西。"}),`
`,(0,r.jsx)(e.p,{children:"这就是为什么："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["场景会设置其所有状态，没有等待时间，也没有固定的顺序。如果您需要等待时间或固定顺序，请使用",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["场景总是设置相同的状态。它不会先检查任何条件。如果状态应取决于某些条件，例如是否有人在家，请使用",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/index.html",children:"自动化"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["场景没有开或关的状态。要恢复到之前的状态，请激活另一个场景。或者先使用",(0,r.jsx)(e.a,{href:"/home-assistant/actions/scene.create/index.html",children:(0,r.jsx)(e.strong,{children:"创建场景"})}),"动作保存当前状态，之后再激活该场景。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"场景编辑器中的实时编辑和审阅模式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景编辑器中的实时编辑和审阅模式",children:"#"}),"场景编辑器中的实时编辑和审阅模式"]}),`
`,(0,r.jsxs)(e.p,{children:["您可以在场景编辑器中创建和编辑场景，位置在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),"。编辑器有两种模式："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实时编辑"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["所有更改都会立即应用到您的设备上，因此您可以看到场景的效果。当您离开编辑器或切换到",(0,r.jsx)(e.strong,{children:"审阅模式"}),"时，您的设备会恢复到之前的状态。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"审阅模式"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["您可以查看场景而不应用它。您可以更改其详细信息，并移除设备或实体。要添加设备或更改其状态，请切换到会应用场景的",(0,r.jsx)(e.strong,{children:"实时编辑"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["新场景以",(0,r.jsx)(e.strong,{children:"实时编辑"}),"模式打开。已保存的场景以",(0,r.jsx)(e.strong,{children:"审阅模式"}),"打开。"]}),`
`,(0,r.jsxs)(e.h2,{id:"创建场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建场景",children:"#"}),"创建场景"]}),`
`,(0,r.jsx)(e.p,{children:"您通常在场景编辑器中创建场景。您也可以从已有场景的副本开始、用 YAML 编写场景、使用来自其他集成的场景，或从自动化创建临时场景。"}),`
`,(0,r.jsxs)(e.h3,{id:"在场景编辑器中创建场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在场景编辑器中创建场景",children:"#"}),"在场景编辑器中创建场景"]}),`
`,(0,r.jsx)(e.p,{children:"在场景编辑器中，您添加属于该场景的设备，并将它们设置为所需的状态。编辑器会立即将您的更改应用到设备上，因此您可以在操作过程中看到结果。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),"，然后选择",(0,r.jsx)(e.strong,{children:"创建场景"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["编辑器以",(0,r.jsx)(e.strong,{children:"实时编辑"}),"模式打开。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"设备"}),"下，选择",(0,r.jsx)(e.strong,{children:"添加设备"}),`，然后选择一个设备。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果要添加单个实体，请在",(0,r.jsx)(e.strong,{children:"实体"}),"下选择",(0,r.jsx)(e.strong,{children:"添加实体"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`将每个设备设置为场景所需的状态，例如，打开一盏灯并设置其亮度。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"要更改实体，请在列表中选择它，并在打开的对话框中进行更改。您也可以通过其他任何方式更改它，例如在仪表盘上或设备本身上。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["为场景输入",(0,r.jsx)(e.strong,{children:"名称"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["可选：选择一个",(0,r.jsx)(e.strong,{children:"图标"}),"和",(0,r.jsx)(e.strong,{children:"区域"}),"，或选择",(0,r.jsx)(e.strong,{children:"添加分类"}),"或",(0,r.jsx)(e.strong,{children:"添加标签"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"保存"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：场景会存储其设备和实体的当前状态。编辑器切换到",(0,r.jsx)(e.strong,{children:"审阅模式"}),"，您的设备恢复到之前的状态。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"复制场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#复制场景",children:"#"}),"复制场景"]}),`
`,(0,r.jsx)(e.p,{children:"要创建一个与已有场景相似的场景，可以复制它，然后修改副本。"}),`
`,(0,r.jsx)(e.p,{children:"副本会继承原始场景的设备和实体，但不包括其状态。保存副本时，它会存储设备当时的实际状态。这就是为什么要先应用原始场景。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在原始场景所在行，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"应用"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您的设备会变为原始场景的状态。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["打开原始场景，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"复制场景"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["一个副本会作为新场景在",(0,r.jsx)(e.strong,{children:"实时编辑"}),"模式下打开，名称为原始场景名称加上“(Duplicate)”后缀。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"更改设备、实体或状态。"}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["更改",(0,r.jsx)(e.strong,{children:"名称"}),"，然后选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"用-yaml-创建场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用-yaml-创建场景",children:"#"}),"用 YAML 创建场景"]}),`
`,(0,r.jsxs)(e.p,{children:["您也可以用 YAML 编写场景，例如在您的 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 文件中。有关选项和示例，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/scene/index.html#defining-scenes-in-yaml",children:"在 YAML 中定义场景"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"从其他集成创建场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从其他集成创建场景",children:"#"}),"从其他集成创建场景"]}),`
`,(0,r.jsxs)(e.p,{children:["一些集成（例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/hue/index.html",children:"Philips Hue"}),"）提供自己的场景。这些场景的设置位置取决于集成本身，例如 Hue 应用或 KNX 面板。它们在 Home Assistant 中显示为场景实体。有关详细信息，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/scene/index.html#scenes-from-other-integrations",children:"来自其他集成的场景"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"从自动化创建临时场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从自动化创建临时场景",children:"#"}),"从自动化创建临时场景"]}),`
`,(0,r.jsx)(e.p,{children:"自动化或脚本可以将某些设备的当前状态保存到临时场景中，更改设备状态，之后再恢复保存的状态。当您重新加载场景或重启 Home Assistant 时，该场景会被移除。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"，打开该自动化或脚本。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在",(0,r.jsx)(e.strong,{children:"然后执行"}),"部分，选择",(0,r.jsx)(e.strong,{children:"添加动作"}),"，搜索并选择",(0,r.jsx)(e.strong,{children:"创建场景"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["为临时场景输入",(0,r.jsx)(e.strong,{children:"场景实体 ID"}),"，例如 ",(0,r.jsx)(e.code,{children:"before"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在",(0,r.jsx)(e.strong,{children:"实体快照"}),"下，选择要保存其当前状态的实体。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"添加更改设备的动作。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["要恢复保存的状态，为临时场景添加",(0,r.jsx)(e.a,{href:"/home-assistant/actions/scene.turn_on/index.html",children:(0,r.jsx)(e.strong,{children:"激活场景"})}),"动作。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["临时场景只有在",(0,r.jsx)(e.strong,{children:"创建场景"}),"运行后才存在，因此通常无法在列表中选择它。请改为在该动作上选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"在 YAML 中编辑"}),"，并输入场景的实体 ID："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.turn_on"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.before"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["有关",(0,r.jsx)(e.strong,{children:"创建场景"}),"动作的所有选项，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/scene.create/index.html",children:"创建场景"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"激活场景的方式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#激活场景的方式",children:"#"}),"激活场景的方式"]}),`
`,(0,r.jsx)(e.p,{children:"当您激活场景时，Home Assistant 会将其每个设备和实体设置为场景中存储的状态。您可以通过多种方式激活场景："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`从场景列表：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),"。在场景所在行，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"应用"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`从场景编辑器：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["打开场景，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"应用"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"应用"}),"在",(0,r.jsx)(e.strong,{children:"实时编辑"}),"模式下或保存场景之前不可用。在",(0,r.jsx)(e.strong,{children:"实时编辑"}),"模式下，场景已经应用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`从仪表盘：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["将场景添加到卡片中，例如",(0,r.jsx)(e.a,{href:"/home-assistant/dashboards/entities/index.html",children:"实体卡片"}),"，然后选择",(0,r.jsx)(e.strong,{children:"激活"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`通过 Assist：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"将场景暴露给 Assist"}),"，然后说，例如，“激活电影之夜场景”。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`从自动化或脚本：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["使用",(0,r.jsx)(e.a,{href:"/home-assistant/actions/scene.turn_on/index.html",children:(0,r.jsx)(e.strong,{children:"激活场景"})}),"动作。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要在场景被激活时启动自动化，请使用",(0,r.jsx)(e.a,{href:"/home-assistant/triggers/scene.activated/index.html",children:(0,r.jsx)(e.strong,{children:"场景已激活"})}),"触发器。"]}),`
`,(0,r.jsxs)(e.h2,{id:"编辑场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#编辑场景",children:"#"}),"编辑场景"]}),`
`,(0,r.jsxs)(e.p,{children:["您在场景编辑器中编辑场景。场景编辑器可以编辑存储在您的 ",(0,r.jsx)(e.code,{children:"scenes.yaml"})," 文件中且具有 ",(0,r.jsx)(e.code,{children:"id"})," 的场景。这包括您在场景编辑器中创建的所有场景。"]}),`
`,(0,r.jsxs)(e.h3,{id:"在可视化编辑器中编辑场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在可视化编辑器中编辑场景",children:"#"}),"在可视化编辑器中编辑场景"]}),`
`,(0,r.jsxs)(e.p,{children:["要添加设备或更改场景存储的状态，请在",(0,r.jsx)(e.strong,{children:"实时编辑"}),"模式下编辑场景。编辑时，场景会应用到您的设备上。如果只是要移除设备或实体，则不需要",(0,r.jsx)(e.strong,{children:"实时编辑"}),"：您可以在",(0,r.jsx)(e.strong,{children:"审阅模式"}),"下移除它们，然后选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),`，打开该场景。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["编辑器以",(0,r.jsx)(e.strong,{children:"审阅模式"}),"打开。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"实时编辑"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["场景会应用到您的设备上。如果您有未保存的更改，请选择",(0,r.jsx)(e.strong,{children:"保存并实时编辑"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"添加设备和实体，或更改它们的状态。"}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"在-yaml-编辑器中编辑场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-编辑器中编辑场景",children:"#"}),"在 YAML 编辑器中编辑场景"]}),`
`,(0,r.jsx)(e.p,{children:"在 YAML 编辑器中，您可以直接查看和更改场景的 YAML，例如更改某个值，或从另一个场景粘贴实体。YAML 编辑器不会将场景应用到您的设备上。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),"，打开该场景。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"在 YAML 中编辑"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果编辑器之前处于",(0,r.jsx)(e.strong,{children:"实时编辑"}),"模式，您的设备会恢复到之前的状态。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["更改 YAML，然后选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["要返回可视化编辑器，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"在可视化编辑器中编辑"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["编辑器切换到",(0,r.jsx)(e.strong,{children:"审阅模式"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"重命名场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重命名场景",children:"#"}),"重命名场景"]}),`
`,(0,r.jsx)(e.p,{children:"您可以更改场景的名称及其图标、区域、分类和标签，而不会更改其设备及其状态。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),"，打开该场景。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"重命名"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["更改",(0,r.jsx)(e.strong,{children:"名称"}),"以及您想更改的其他详细信息。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"重命名"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["要保留更改，请选择",(0,r.jsx)(e.strong,{children:"保存"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"重命名"}),"只在编辑器中更改场景。如果您未保存就离开编辑器，它会询问您是否要离开，更改将会丢失。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["重命名场景不会更改其实体 ID，例如 ",(0,r.jsx)(e.code,{children:"scene.movie_night"}),"。要更改实体 ID，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#changing-the-attributes-of-an-entity",children:"更改实体的属性"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"无法在场景编辑器中编辑的场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法在场景编辑器中编辑的场景",children:"#"}),"无法在场景编辑器中编辑的场景"]}),`
`,(0,r.jsxs)(e.p,{children:["场景编辑器无法编辑不在 ",(0,r.jsx)(e.code,{children:"scenes.yaml"})," 中或没有 ",(0,r.jsx)(e.code,{children:"id"})," 的场景。根据此类场景的来源，按以下方式更改它："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["另一个 YAML 文件中的场景：将该场景移动到 ",(0,r.jsx)(e.code,{children:"scenes.yaml"}),"，并为其添加 ",(0,r.jsx)(e.code,{children:"id"}),"。有关步骤，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/scene/index.html#editing-a-yaml-scene-in-the-scene-editor",children:"在场景编辑器中编辑 YAML 场景"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["来自其他集成的场景：在该集成管理其场景的地方更改场景。有关详细信息，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/scene/index.html#scenes-from-other-integrations",children:"来自其他集成的场景"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["来自",(0,r.jsx)(e.strong,{children:"创建场景"}),"动作的临时场景：这些无法编辑。要更改其中一个，请使用相同的",(0,r.jsx)(e.strong,{children:"场景实体 ID"})," 再次运行",(0,r.jsx)(e.strong,{children:"创建场景"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"删除场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除场景",children:"#"}),"删除场景"]}),`
`,(0,r.jsx)(e.p,{children:"如果您不再需要某个场景，可以删除它。使用该场景的自动化、脚本和仪表盘在此之后将无法激活它。"}),`
`,(0,r.jsx)(e.p,{children:"要从场景列表中删除场景："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在场景所在行，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"删除"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"无法在场景编辑器中删除的场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法在场景编辑器中删除的场景",children:"#"}),"无法在场景编辑器中删除的场景"]}),`
`,(0,r.jsxs)(e.p,{children:["您只能删除可以在场景编辑器中编辑的场景。关于哪些场景可以编辑，请参阅",(0,r.jsx)(e.a,{href:"#scenes-you-cant-edit-in-the-scene-editor",children:"无法在场景编辑器中编辑的场景"}),"。要删除其他场景，请使用与其来源相匹配的方法："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["另一个 YAML 文件中的场景，或 ",(0,r.jsx)(e.code,{children:"scenes.yaml"})," 中没有 ",(0,r.jsx)(e.code,{children:"id"})," 的场景：从其 YAML 文件中移除该场景，然后",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/scene/index.html#reloading-scenes",children:"重新加载场景"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["来自其他集成的场景：在该集成管理其场景的地方删除场景。有关详细信息，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/scene/index.html#scenes-from-other-integrations",children:"来自其他集成的场景"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["来自",(0,r.jsx)(e.strong,{children:"创建场景"}),"动作的临时场景：使用",(0,r.jsx)(e.a,{href:"/home-assistant/actions/scene.delete/index.html",children:(0,r.jsx)(e.strong,{children:"删除场景"})}),"动作。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(h,{...s})}):h(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fscene.md"]={toc:[{id:"何时使用场景",text:"何时使用场景",depth:2},{id:"场景的工作原理",text:"场景的工作原理",depth:2},{id:"场景编辑器中的实时编辑和审阅模式",text:"场景编辑器中的实时编辑和审阅模式",depth:2},{id:"创建场景",text:"创建场景",depth:2},{id:"在场景编辑器中创建场景",text:"在场景编辑器中创建场景",depth:3},{id:"复制场景",text:"复制场景",depth:3},{id:"用-yaml-创建场景",text:"用 YAML 创建场景",depth:3},{id:"从其他集成创建场景",text:"从其他集成创建场景",depth:3},{id:"从自动化创建临时场景",text:"从自动化创建临时场景",depth:3},{id:"激活场景的方式",text:"激活场景的方式",depth:2},{id:"编辑场景",text:"编辑场景",depth:2},{id:"在可视化编辑器中编辑场景",text:"在可视化编辑器中编辑场景",depth:3},{id:"在-yaml-编辑器中编辑场景",text:"在 YAML 编辑器中编辑场景",depth:3},{id:"重命名场景",text:"重命名场景",depth:3},{id:"无法在场景编辑器中编辑的场景",text:"无法在场景编辑器中编辑的场景",depth:3},{id:"删除场景",text:"删除场景",depth:2},{id:"无法在场景编辑器中删除的场景",text:"无法在场景编辑器中删除的场景",depth:3}],title:"场景",headingTitle:"场景",frontmatter:{title:"场景",description:"场景可以一步将一组设备设置为保存的状态。了解场景的工作原理、何时使用场景，以及如何创建、激活、编辑和删除场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/scene/"},{title:"场景集成"},{docs:"/docs/automation/which-tool-to-use/"},{title:"该使用哪种工具"}],search:!1},description:"场景可以一步将一组设备设置为保存的状态。了解场景的工作原理、何时使用场景，以及如何创建、激活、编辑和删除场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);