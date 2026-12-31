"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5an"],{eQ(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function t(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工具",children:"#"}),"工具"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"工具"}),"让您可以查看 Home Assistant 中正在发生的事情并进行尝试，而无需先创建自动化或仪表盘。例如，您可以查看某个实体的当前状态、控制某个设备、测试模板，或者查看发生了哪些事件。工具对所有管理员都有用，而不仅仅是开发者。"]}),`
`,(0,n.jsx)(e.p,{children:"工具仅对管理员可用。"}),`
`,(0,n.jsxs)(e.p,{children:["要打开工具，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_yaml/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_yaml.svg",alt:"Open 设置 > 工具 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/screenshots/tools.png",alt:"Screenshot showing the Tools page in Home Assistant"}),`
Home Assistant 工具页面的截图。
`]}),`
`,(0,n.jsx)(e.p,{children:"工具页面包含以下标签页："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.a,{href:"#yaml-tab",children:[(0,n.jsx)(e.strong,{children:"YAML"})," 标签页"]}),"：检查您的配置、重新加载 YAML 配置，以及重启 Home Assistant。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.a,{href:"#states-tab",children:[(0,n.jsx)(e.strong,{children:"状态"})," 标签页"]}),"：查看实体的当前状态和属性，并设置状态以测试自动化。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.a,{href:"#actions-tab",children:[(0,n.jsx)(e.strong,{children:"动作"})," 标签页"]}),"：执行任何动作，例如控制设备。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.a,{href:"#action-history-tab",children:[(0,n.jsx)(e.strong,{children:"动作历史"})," 标签页"]}),"：查看在您选择的时间段内执行过的动作。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.a,{href:"#template-editor-tab",children:[(0,n.jsx)(e.strong,{children:"模板"})," 标签页"]}),"：编写模板并立即查看其结果。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.a,{href:"#events-tab",children:[(0,n.jsx)(e.strong,{children:"事件"})," 标签页"]}),"：触发事件，或监听事件以查看会发生什么。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.a,{href:"#statistics-tab",children:[(0,n.jsx)(e.strong,{children:"统计"})," 标签页"]}),"：查找、修复和调整长期统计。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.a,{href:"#assist-tab",children:[(0,n.jsx)(e.strong,{children:"Assist"})," 标签页"]}),"：测试 Assist 如何理解一句话。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"yaml-标签页",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-标签页",children:"#"}),"YAML 标签页"]}),`
`,(0,n.jsx)(e.p,{children:"YAML 标签页提供了触发配置文件检查和重新加载配置的按钮。重新加载是应用您对配置所做更改所必需的。"}),`
`,(0,n.jsxs)(e.p,{children:["它与",(0,n.jsx)(e.strong,{children:"快速重新加载"}),"几乎相同，后者可以从 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open 设置 > 系统 in your Home Assistant instance."})})," 下的电源 [mdi:power] 图标打开。唯一的区别是",(0,n.jsx)(e.strong,{children:"快速重新加载"}),"会重新加载所有配置，而此 YAML 标签页允许您一次只重新加载一个特定的配置。快速重新加载的步骤，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#reloading-the-yaml-configuration",children:"重新加载 YAML 配置"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"重新加载-yaml-配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载-yaml-配置",children:"#"}),"重新加载 YAML 配置"]}),`
`,(0,n.jsxs)(e.p,{children:["要使配置更改生效，必须重新加载配置。Home Assistant 中大多数集成（不与设备或服务交互的集成）都可以重新加载对 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 中其配置所做的更改，而无需重启 Home Assistant。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_yaml/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_yaml.svg",alt:"Open 设置 > 工具 > YAML in your Home Assistant instance."})}),"，并向下滚动到 ",(0,n.jsx)(e.strong,{children:"YAML 配置重新加载"})," 部分。或者，在界面的任意位置按 ",(0,n.jsx)(e.strong,{children:"C"})," 键打开",(0,n.jsx)(e.a,{href:"/home-assistant/docs/tools/quick-search/index.html",children:"快速搜索"}),"的命令面板，然后搜索 ",(0,n.jsx)(e.code,{children:"reload"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["您将看到一个集成列表，例如",(0,n.jsx)(e.strong,{children:"自动化"}),"或",(0,n.jsx)(e.strong,{children:"对话"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/docs/configuration/reloading_config.png",alt:"Reload configuration changes"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"根据您在列表中找到的内容，您可以继续重新加载，或者需要重启 Home Assistant："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`如果该集成在列表中，请选择它以重新加载设置。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，如果您更改了",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/basic/index.html",children:"常规设置"}),"，可以选择",(0,n.jsx)(e.strong,{children:"位置与自定义"}),"来应用这些更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果该集成不在列表中，您需要",(0,n.jsx)(e.strong,{children:"重启"})," Home Assistant 才能使更改生效。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"状态标签页",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态标签页",children:"#"}),"状态标签页"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"状态"}),"标签页列出了您所有的实体，以及它们当前的状态和属性。这就是 Home Assistant 在那一刻所看到的内容。"]}),`
`,(0,n.jsxs)(e.p,{children:["您也可以在这里设置实体的状态。这只会改变 Home Assistant 显示的内容，并不会控制设备。例如，将 ",(0,n.jsx)(e.code,{children:"light.bedroom"})," 从 ",(0,n.jsx)(e.code,{children:"off"})," 设置为 ",(0,n.jsx)(e.code,{children:"on"})," 并不会打开灯。不过，以该状态变化为触发器的自动化仍会启动，这使得它对测试很有用。此更改是临时的：下次设备报告其状态时，Home Assistant 会再次显示真实状态。要控制设备，请改为在",(0,n.jsx)(e.a,{href:"#actions-tab",children:"动作标签页"}),"中执行动作。"]}),`
`,(0,n.jsxs)(e.h3,{id:"筛选实体列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#筛选实体列表",children:"#"}),"筛选实体列表"]}),`
`,(0,n.jsx)(e.p,{children:"列表可能包含数百个实体。要找到您要找的实体，或者检查哪些实体具有某个状态或属性，请筛选列表。例如，您可以显示所有已开启的 lights（灯），或某个区域中的所有实体。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open 设置 > 工具 > 状态 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要显示更多列，请在列表上方选择",(0,n.jsx)(e.strong,{children:"设备"}),"、",(0,n.jsx)(e.strong,{children:"区域"}),"或",(0,n.jsx)(e.strong,{children:"属性"}),"。这些选项在窄屏上不会显示。"]}),`
`,(0,n.jsxs)(e.li,{children:[`在列上方的筛选字段中，输入您要查找的文本。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["筛选不区分大小写，并匹配文本的任意部分。要使用通配符，请输入 ",(0,n.jsx)(e.code,{children:"*"}),"，例如 ",(0,n.jsx)(e.code,{children:"office*light"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"筛选实体"}),"匹配实体 ID 和实体名称。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"筛选属性"}),"匹配属性的名称和值。要筛选特定属性，请输入其名称和值，以冒号分隔。例如，",(0,n.jsx)(e.code,{children:"location:3"})," 显示名称包含 ",(0,n.jsx)(e.code,{children:"location"})," 且值包含 ",(0,n.jsx)(e.code,{children:"3"})," 的属性的实体。"]}),`
`,(0,n.jsx)(e.li,{children:"结果：列表只显示匹配所有筛选条件的实体。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"设置实体的状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置实体的状态",children:"#"}),"设置实体的状态"]}),`
`,(0,n.jsx)(e.p,{children:"使用此功能可以在不更改设备的情况下，测试自动化对状态变化的反应。"}),`
`,(0,n.jsxs)(l.P,{type:"note",title:"Note",children:[(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"设备意外动作的风险"})]}),(0,n.jsx)(e.p,{children:"设置状态会启动所有以该状态变化为触发器的自动化。这些自动化控制真实的设备和服务。"}),(0,n.jsx)(e.p,{children:"为避免这种情况："}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在设置状态之前，检查哪些自动化会响应此实体。"}),`
`,(0,n.jsx)(e.li,{children:`关闭您不希望运行的这些自动化。
:::`}),`
`]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open 设置 > 工具 > 状态 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在列表中，选择实体 ID。或者，在顶部的",(0,n.jsx)(e.strong,{children:"设置状态"}),"部分，选择",(0,n.jsx)(e.strong,{children:"选择实体"}),`并选择该实体。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：",(0,n.jsx)(e.strong,{children:"设置状态"}),"部分会显示该实体当前的状态和属性。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"状态"}),"下，输入新状态。要测试触发器，请重现它所响应的变化，即其",(0,n.jsx)(e.strong,{children:"从"}),"和",(0,n.jsx)(e.strong,{children:"到"}),"选项中设置的值。如果实体已经处于新状态，请先将其设置为另一个状态。再次设置相同的状态不算状态变化，因此触发器不会响应。"]}),`
`,(0,n.jsxs)(e.li,{children:["可选：在",(0,n.jsx)(e.strong,{children:"状态属性（YAML，可选）"}),"下，更改属性。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"设置状态"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：Home Assistant 显示新状态，以该状态变化为触发器的自动化会启动。设备不会更改。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要将实体的当前状态重新加载到表单中，请选择",(0,n.jsx)(e.strong,{children:"刷新"})," [mdi:refresh]。"]}),`
`]}),(0,n.jsxs)(e.h2,{id:"动作标签页",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作标签页",children:"#"}),"动作标签页"]}),(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"标签页让您可以执行 Home Assistant 中可用的任何动作，而无需创建自动化或脚本。您可以用它直接控制设备、在自动化中使用某个动作之前先试用它及其选项，或者查看动作返回的数据。"]}),(0,n.jsx)(e.p,{children:"动作列表包含所有已设置的集成的动作，以及您的脚本。如果缺少某个动作，则提供该动作的集成未设置，或设置不正确。"}),(0,n.jsx)(e.p,{children:"大多数动作作用于一个目标，例如某个实体、设备或区域。在省略目标之前，请先检查该动作的选项，因为某些动作在未选择目标时会作用于所有受支持的实体。"}),(0,n.jsxs)(e.h3,{id:"执行动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#执行动作",children:"#"}),"执行动作"]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open 设置 > 工具 > 动作 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"动作"}),"下拉列表中，选择动作。列表显示每个动作的名称，右侧是其所属的集成。例如，要打开灯，请选择",(0,n.jsx)(e.strong,{children:"打开灯"}),"，旁边是",(0,n.jsx)(e.strong,{children:"灯"}),"。您也可以按名称、集成或动作 ID 搜索，例如 ",(0,n.jsx)(e.code,{children:"light.turn_on"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：会显示该动作的选项。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果该动作接受目标，请选择",(0,n.jsx)(e.strong,{children:"添加目标"}),"，然后选择您要控制的对象，例如某个实体或区域。"]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要排除某些实体，请选择",(0,n.jsx)(e.strong,{children:"排除目标"}),`，然后选择要排除的对象。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，排除某个区域中的一盏灯。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"填写您需要的选项。"}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"执行动作"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：动作会运行。如果动作返回数据，数据会显示在",(0,n.jsx)(e.strong,{children:"响应"}),"下。要在模板中使用这些数据，请选择",(0,n.jsx)(e.strong,{children:"以模板形式复制到剪贴板"}),"。"]}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(e.h3,{id:"在-yaml-模式下执行动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-模式下执行动作",children:"#"}),"在 YAML 模式下执行动作"]}),(0,n.jsxs)(e.p,{children:["某些选项以及模板仅在 ",(0,n.jsx)(e.strong,{children:"YAML 模式"}),"下可用。在 ",(0,n.jsx)(e.strong,{children:"UI 模式"}),"下，这些选项会列在",(0,n.jsx)(e.strong,{children:"仅在 YAML 模式下可用的参数"}),"下。"]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open 设置 > 工具 > 动作 in your Home Assistant instance."})}),"，并在",(0,n.jsx)(e.strong,{children:"动作"}),"下拉列表中选择动作。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"YAML 模式"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：动作以 YAML 形式显示。其下方，",(0,n.jsx)(e.strong,{children:"所有可用参数"}),"列出了该动作的所有选项。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["编辑 YAML。要填入示例值，请选择",(0,n.jsx)(e.strong,{children:"填入示例数据"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"例如，以红色全亮度打开一盏灯："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.bedroom"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  brightness"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 255"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  rgb_color"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"255"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择",(0,n.jsx)(e.strong,{children:"执行动作"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：动作会运行。如果动作返回数据，数据会显示在",(0,n.jsx)(e.strong,{children:"响应"}),"下。"]}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(e.h2,{id:"动作历史标签页",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作历史标签页",children:"#"}),"动作历史标签页"]}),(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"动作历史"}),"标签页列出了在您选择的时间段内 Home Assistant 中执行过的动作。对于每个动作，它会显示该动作作用于什么、由什么执行，以及何时执行。您可以用它来查明某个设备为何开启或关闭、哪个自动化或脚本执行了某个动作，或者某个动作是使用哪些数据执行的。"]}),(0,n.jsxs)(e.p,{children:["仅当 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logbook/index.html",children:"Activity"})," 集成已加载时才会显示此标签页。",(0,n.jsx)(e.strong,{children:"Activity"})," 是",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/default_config/index.html",children:"默认配置"}),"的一部分。动作历史来自 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:"Recorder"})," 维护的数据库，因此它只覆盖 Recorder 保留的时间段。"]}),(0,n.jsx)(e.p,{children:"列表显示以下列："}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：动作的名称。名称下方显示动作 ID，例如",(0,n.jsx)(e.strong,{children:"打开灯"}),"及 ",(0,n.jsx)(e.code,{children:"light.turn_on"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：动作所作用的实体、设备、区域、楼层和标签。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"原因"}),"：执行动作的对象，例如用户、自动化、脚本、状态更改或某个集成。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"时间"}),"：动作执行的日期和时间，精确到秒。最新的动作显示在最前面。"]}),`
`]}),(0,n.jsxs)(e.h3,{id:"查看动作历史",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看动作历史",children:"#"}),"查看动作历史"]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_action_history/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_action_history.svg",alt:"Open 设置 > 工具 > 动作历史 in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：列表显示从上一个整点开始直到现在的动作。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"可选：要显示不同的时间段，请在列表顶部选择日期范围。选择一个预设，或选择开始和结束日期及时间。"}),`
`,(0,n.jsx)(e.li,{children:"可选：要查找某个动作，请在搜索框中输入文本。搜索会匹配动作名称、动作 ID、目标和原因。"}),`
`,(0,n.jsxs)(e.li,{children:["可选：要显示自您打开此标签页以来执行的动作，请选择",(0,n.jsx)(e.strong,{children:"刷新"})," [mdi:refresh]。列表不会自动更新。"]}),`
`]}),(0,n.jsxs)(e.h3,{id:"查看动作的详细信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看动作的详细信息",children:"#"}),"查看动作的详细信息"]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_action_history/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_action_history.svg",alt:"Open 设置 > 工具 > 动作历史 in your Home Assistant instance."})}),`，并从列表中选择一个动作。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`结果：对话框会显示该动作的详细信息：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"时间"}),"：动作执行的日期和时间，精确到秒。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"原因"}),"：执行动作的对象或人员，以及（如果可用）触发它的原因。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"用户"}),"：为其执行动作的用户（如果该用户尚未显示为原因）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"上下文 ID"}),"：执行动作时所在上下文的 ID。您可以用它来查找相关事件。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"数据"}),"：执行动作时使用的数据，以 YAML 格式表示，例如目标和选项。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：如果显示",(0,n.jsx)(e.strong,{children:"查看追踪"}),"，请选择它以打开自动化或脚本的",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html#traces",children:"追踪"}),"，并查看它为何运行。此选项仅在 Home Assistant 仍保留该次运行的追踪时显示。"]}),`
`]}),(0,n.jsxs)(e.h3,{id:"复制动作的-yaml",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#复制动作的-yaml",children:"#"}),"复制动作的 YAML"]}),(0,n.jsx)(e.p,{children:"您可以复制某个动作的 YAML，并在自动化或脚本中使用它。"}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_action_history/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_action_history.svg",alt:"Open 设置 > 工具 > 动作历史 in your Home Assistant instance."})}),"，并从列表中选择一个动作。"]}),`
`,(0,n.jsxs)(e.li,{children:["在动作对话框中，选择",(0,n.jsx)(e.strong,{children:"以 YAML 复制"}),` [mdi:content-copy] 按钮来复制 YAML。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：该动作连同其目标和数据一起被复制，格式与自动化中的动作相同。"}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(e.h3,{id:"再次执行动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#再次执行动作",children:"#"}),"再次执行动作"]}),(0,n.jsx)(e.p,{children:"要使用相同的数据再次执行某个动作："}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_action_history/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_action_history.svg",alt:"Open 设置 > 工具 > 动作历史 in your Home Assistant instance."})}),"，并从列表中选择一个动作。"]}),`
`,(0,n.jsxs)(e.li,{children:["在动作对话框中，选择",(0,n.jsx)(e.strong,{children:"再次执行"}),`。仅当该动作仍然可用时才会显示此按钮。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：动作会再次运行，并像第一次一样控制相同的设备。"}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(e.h2,{id:"模板编辑器标签页",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板编辑器标签页",children:"#"}),"模板编辑器标签页"]}),(0,n.jsxs)(e.p,{children:["模板让您可以根据 Home Assistant 数据创建动态内容，例如列出哪些灯已开启的通知。在",(0,n.jsx)(e.strong,{children:"模板"}),"标签页中，您可以编写模板并立即查看其结果，结果基于实体的当前状态。您可以用它在自动化、脚本或模板实体中使用模板之前先进行试用。有关模板的介绍，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"。"]}),(0,n.jsx)(e.p,{children:"结果会在您输入时更新，也会在模板所使用的状态发生变化时更新。结果下方，编辑器会显示模板何时更新："}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在每分钟的开始，如果模板使用了当前时间。"}),`
`,(0,n.jsx)(e.li,{children:"当列出的某个实体或域发生变化时。"}),`
`,(0,n.jsx)(e.li,{children:"当任何状态发生变化时，如果模板使用了所有状态。"}),`
`,(0,n.jsx)(e.li,{children:"不会自动更新，如果模板未使用任何状态或当前时间。"}),`
`]}),(0,n.jsx)(e.p,{children:"您的模板会保存在浏览器中，因此下次打开此标签页时它仍然存在。"}),(0,n.jsxs)(e.h3,{id:"测试模板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试模板",children:"#"}),"测试模板"]}),(0,n.jsx)(e.p,{children:"使用此工具在将模板用于其他地方之前，检查模板是否给出您期望的结果。"}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"模板编辑器"}),`中，输入您的模板。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["编辑器初始显示一个演示模板。若要从空编辑器开始，请在编辑器工具栏中选择",(0,n.jsx)(e.strong,{children:"清除"})," [mdi:trash-can-outline]。若要恢复演示模板，请选择",(0,n.jsx)(e.strong,{children:"重置为演示模板"})," [mdi:restore]。"]}),`
`,(0,n.jsxs)(e.li,{children:["若要获取建议（例如实体 ID 的建议），请将光标放在支持此功能的函数内，然后按 ",(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"Space"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果您的模板使用了仅在自动化或集成中运行时才存在的变量，例如 ",(0,n.jsx)(e.code,{children:"trigger"}),"、",(0,n.jsx)(e.code,{children:"this"})," 或 ",(0,n.jsx)(e.code,{children:"value_json"}),"，请在模板顶部使用 ",(0,n.jsx)(e.code,{children:"{% set %}"})," 自行定义它们。否则，编辑器会显示错误，或显示警告和空结果。有关示例，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/where-to-use/index.html#testing-an-incoming-data-template",children:"测试传入数据模板"}),"。有关详细信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html#why-does-it-work-in-tools-but-not-in-my-automation",children:"为什么我的模板在工具中表现不同？"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"结果"}),`下方，检查输出。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：显示模板的输出及其",(0,n.jsx)(e.strong,{children:"结果类型"}),"。如果模板有错误，则会显示错误消息。有关警告和其他问题，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"当模板正常工作后，删除您在步骤 3 中定义的变量（如有）。否则，模板运行时它们会替换真实值。"}),`
`,(0,n.jsxs)(e.li,{children:["在工具栏中，选择",(0,n.jsx)(e.strong,{children:"复制到剪贴板"})," [mdi:content-copy]。然后将模板粘贴到您的自动化、脚本或模板实体中。"]}),`
`]}),(0,n.jsxs)(e.h2,{id:"事件选项卡",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件选项卡",children:"#"}),"事件选项卡"]}),(0,n.jsxs)(e.p,{children:["事件是 Home Assistant 宣布某事已发生的方式。在",(0,n.jsx)(e.strong,{children:"事件"}),"选项卡中，您可以自行触发事件，或监听事件以查看发生了什么以及事件包含哪些数据。有关事件的更多信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/events/index.html",children:"事件"}),"。"]}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发一个事件来测试带有",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/event/index.html",children:(0,n.jsx)(e.strong,{children:"收到手动事件"})})," 触发器的 自动化，而无需等待事件实际发生。"]}),`
`,(0,n.jsx)(e.li,{children:"监听一个事件以了解其事件类型和数据，从而可以设置对其作出反应的触发器。许多集成在其文档中描述了它们的事件。"}),`
`]}),(0,n.jsxs)(e.h3,{id:"触发事件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发事件",children:"#"}),"触发事件"]}),(0,n.jsx)(e.p,{children:"使用此功能来测试自动化对事件的反应，而无需等待事件实际发生。"}),(0,n.jsxs)(e.p,{children:[`:::note
`,(0,n.jsx)(e.strong,{children:"设备意外操作的风险"})]}),(0,n.jsx)(e.p,{children:"触发事件会启动所有以该事件为触发器的自动化。这些自动化控制真实的设备和服务。"}),(0,n.jsx)(e.p,{children:"为避免这种情况："}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在触发事件之前，检查哪些自动化会对其作出反应。"}),`
`,(0,n.jsx)(e.li,{children:`关闭您不希望运行的这些自动化。
:::`}),`
`]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open Settings > Tools > Events in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"事件类型"}),"下，输入事件类型。您也可以在",(0,n.jsx)(e.strong,{children:"活动监听器"}),"下选择一个事件类型。此列表显示 Home Assistant 中有东西正在监听的事件类型。"]}),`
`,(0,n.jsxs)(e.li,{children:["可选：在",(0,n.jsx)(e.strong,{children:"事件数据（YAML，可选）"}),"下，输入事件的数据。要测试基于事件数据进行筛选的触发器，请至少输入与触发器中相同的数据。额外的数据无关紧要。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"触发事件"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：Home Assistant 触发该事件，以该事件为触发器的自动化随之启动。"}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(e.p,{children:["例如，要触发一个自定义事件，请输入事件类型 ",(0,n.jsx)(e.code,{children:"event_light_state_changed"})," 和以下事件数据："]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"state"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" on"})]})})})}),(0,n.jsx)(e.p,{children:"以下自动化会对该事件作出反应："}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Capture Event"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event_light_state_changed"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Light is turned {{ trigger.event.data.state }}"'})]})]})})}),(0,n.jsxs)(e.h3,{id:"监听事件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#监听事件",children:"#"}),"监听事件"]}),(0,n.jsx)(e.p,{children:"使用此功能查看发生了哪些事件以及它们包含哪些数据。例如，监听事件以了解按下按钮时按钮发送哪个事件，从而可以设置对其作出反应的触发器。监听不会改变 Home Assistant 中的任何内容。"}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open Settings > Tools > Events in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"监听事件"}),"下的",(0,n.jsx)(e.strong,{children:"要订阅的事件"}),`中，输入事件类型。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果您不知道事件类型，请输入 ",(0,n.jsx)(e.code,{children:"*"})," 以监听所有事件。这会显示很多事件，且仅保留最新的 100 个，因此请在下一步中使用",(0,n.jsx)(e.strong,{children:"筛选事件"}),"来缩小范围。"]}),`
`,(0,n.jsxs)(e.li,{children:["您还可以在",(0,n.jsx)(e.strong,{children:"活动监听器"}),"下、",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/events/index.html",children:"事件页面"}),"上或集成的文档中找到事件类型。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要仅捕获包含特定文本的事件，请在",(0,n.jsx)(e.strong,{children:"筛选事件"}),"下输入该文本，例如设备的名称。筛选区分大小写，并且同时匹配事件中的名称和值。当您想监听所有事件时，这很有用。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"开始监听"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`让事件发生，例如按下按钮。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：每个发生的事件都会以 YAML 形式显示，包括其事件类型和数据。列表保留最新的 100 个事件。要在事件之间移动，请使用事件旁边的按钮。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要停止，请选择",(0,n.jsx)(e.strong,{children:"停止监听"}),"。要从列表中移除事件，请选择",(0,n.jsx)(e.strong,{children:"清除事件"}),"。"]}),`
`]}),(0,n.jsxs)(e.h4,{id:"监听事件示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#监听事件示例",children:"#"}),"监听事件：示例"]}),(0,n.jsxs)(e.p,{children:["例如，监听 Shelly 集成的 ",(0,n.jsx)(e.code,{children:"shelly.click"})," 事件类型，当您按下按钮时会显示类似于以下的数据："]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"event_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" shelly.click"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" e09c64a22553484d804353ef97f6fcd6"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" shellybutton1-A4C12A45174"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  channel"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  click_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"origin"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" LOCAL"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"time_fired"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2021-04-28T08:53:12.755729+00:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"context"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" e0f379706563aaa0c2c1fda5174b5a0e"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  parent_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" null"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  user_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" null"})]})]})})}),(0,n.jsxs)(e.h2,{id:"统计选项卡",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计选项卡",children:"#"}),"统计选项卡"]}),(0,n.jsxs)(e.p,{children:["Home Assistant 为随时间测量某些内容的传感器（例如温度或能耗）保留 长期统计。一些 集成也会直接添加统计信息，而无需传感器，例如您的公用事业公司报告的能耗。Home Assistant 将统计信息存储在其数据库中，该数据库由 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:"Recorder"})," 维护。历史图表、统计卡片和能源仪表盘都使用这些统计信息。",(0,n.jsx)(e.strong,{children:"统计"}),"选项卡列出所有长期统计信息，包括其名称、统计 ID、单位、来源以及任何问题。有关统计信息的工作原理，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/long-term-statistics/index.html",children:"长期统计"}),"。"]}),(0,n.jsxs)(e.p,{children:["使用",(0,n.jsx)(e.strong,{children:"统计"}),"选项卡可以："]}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"查找某个 集成创建的统计信息，例如在能源仪表盘中使用它们。"}),`
`,(0,n.jsx)(e.li,{children:"修复阻止 Home Assistant 为某个实体保留统计信息的问题。"}),`
`,(0,n.jsx)(e.li,{children:"纠正错误的值，例如能耗中的尖峰值。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#deleting-statistics",children:"删除统计信息"}),"（不再需要的），或",(0,n.jsx)(e.a,{href:"#deleting-statistics-in-a-time-range",children:"从时间范围中移除错误读数"}),"。"]}),`
`]}),(0,n.jsxs)(e.h3,{id:"修复统计问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修复统计问题",children:"#"}),"修复统计问题"]}),(0,n.jsxs)(e.p,{children:["如果 Home Assistant 无法为某个实体保留统计信息，",(0,n.jsx)(e.strong,{children:"问题"}),"列会显示原因。例如，该实体不再被记录，或其单位已更改。"]}),(0,n.jsxs)(e.p,{children:[`:::important
`,(0,n.jsx)(e.strong,{children:"数据丢失的风险"})]}),(0,n.jsx)(e.p,{children:"某些修复会删除实体的统计信息。已删除的统计信息无法恢复，除非通过备份。"}),(0,n.jsx)(e.p,{children:"为避免这种情况："}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在选择",(0,n.jsx)(e.strong,{children:"删除"}),"之前，仔细阅读对话框。"]}),`
`,(0,n.jsxs)(e.li,{children:["在删除统计信息之前，",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#creating-a-manual-backup",children:"创建备份"}),`。
:::`]}),`
`]}),(0,n.jsxs)(e.h4,{id:"修复统计问题-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修复统计问题-1",children:"#"}),"修复统计问题"]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在有问题的统计信息所在行中，选择",(0,n.jsx)(e.strong,{children:"修复问题"}),"。如果 Home Assistant 无法为您修复该问题，则按钮名称为",(0,n.jsx)(e.strong,{children:"信息"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`结果：对话框会解释该问题以及您可以采取的措施。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/docs/developer-tools/statistics_issue.png",alt:"统计问题消息"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`按照对话框中的说明操作。您可以采取的措施取决于问题：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果单位已更改，请更新旧统计信息的单位，而不转换数值。或者删除旧统计信息，以便 Home Assistant 重新开始。"}),`
`,(0,n.jsx)(e.li,{children:"如果平均值类型已更改，请删除旧统计信息，以便 Home Assistant 重新开始。"}),`
`,(0,n.jsx)(e.li,{children:"如果实体没有状态，例如因为您移除了其设备，您可以删除其旧统计信息。"}),`
`,(0,n.jsxs)(e.li,{children:["如果实体未被记录或不再被记录，请将其重新包含在 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:"Recorder"})," 中，以便 Home Assistant 可以为其保留统计信息。如果实体不再被记录且您不需要其旧统计信息，您可以删除它们。"]}),`
`,(0,n.jsx)(e.li,{children:"如果实体不再具有状态类（state class），则在状态类恢复之前，Home Assistant 无法为其保留统计信息。如果您自己设置了状态类，请纠正它。如果状态类由集成提供，请向该集成报告问题。如果您不再需要旧统计信息，可以删除它们。"}),`
`,(0,n.jsx)(e.li,{children:"结果：该问题不再显示在列表中。删除统计信息后，问题消失可能需要一点时间。"}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(e.h3,{id:"调整统计信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调整统计信息",children:"#"}),"调整统计信息"]}),(0,n.jsx)(e.p,{children:"有时统计信息在某个时间点的数值有误，例如在仪表重置之后，或传感器报告错误读数时。这在图表和能源仪表盘中显示为尖峰。您可以纠正该值。这适用于随时间累加的统计信息，例如能源或用水量。"}),(0,n.jsxs)(e.h4,{id:"调整统计信息-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调整统计信息-1",children:"#"}),"调整统计信息"]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在统计信息所在行中，选择",(0,n.jsx)(e.strong,{children:"调整总和"}),` [mdi:slope-uphill]。如果未显示此按钮，则该统计信息无法调整。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：",(0,n.jsx)(e.strong,{children:"调整统计信息"}),"对话框会显示当前时间附近的变化。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`找到错误的值：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要查看统计信息历史中 10 个最大的变化，请选择",(0,n.jsx)(e.strong,{children:"异常值"}),"。尖峰通常是其中之一。"]}),`
`,(0,n.jsxs)(e.li,{children:["要查看特定时刻，请在",(0,n.jsx)(e.strong,{children:"选择时间"}),`下输入日期和时间。对话框会显示该时间前后最多五个变化。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/docs/developer-tools/adjust-statistics.png",alt:"显示调整统计信息对话框的截图，其中可以选择要调整的时间、日期和数值"})]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"选择错误的值。"}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"新值"}),"下，输入该时段的正确变化量，而不是仪表读数。例如，对于仪表重置后的尖峰，输入 ",(0,n.jsx)(e.code,{children:"0"}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/docs/developer-tools/adjust-statistic-value.png",alt:"显示调整先前所选统计数值对话框的截图"})]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"调整"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：该值已被纠正，图表显示新值。"}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(e.h3,{id:"删除统计信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除统计信息",children:"#"}),"删除统计信息"]}),(0,n.jsx)(e.p,{children:"使用此功能移除不再需要的统计信息，例如已移除的设备或集成的统计信息。"}),(0,n.jsxs)(e.p,{children:[`:::important
`,(0,n.jsx)(e.strong,{children:"数据丢失的风险"})]}),(0,n.jsx)(e.p,{children:"已删除的统计信息无法恢复，除非通过备份。"}),(0,n.jsx)(e.p,{children:"为避免这种情况："}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"检查您是否选择了正确的统计信息。"}),`
`,(0,n.jsxs)(e.li,{children:["在删除统计信息之前，",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#creating-a-manual-backup",children:"创建备份"}),`。
:::`]}),`
`]}),(0,n.jsxs)(e.h4,{id:"删除统计信息-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除统计信息-1",children:"#"}),"删除统计信息"]}),(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在搜索字段旁边，选择",(0,n.jsx)(e.strong,{children:"进入选择模式"})," [mdi:format-list-checks]。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择您要删除的统计信息。要选择所有有问题的统计信息，请打开选择菜单并选择",(0,n.jsx)(e.strong,{children:"选择所有有问题的项"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"删除所选统计信息"}),"，然后选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：统计信息已从数据库中删除。"}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(e.h3,{id:"删除时间范围内的统计信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除时间范围内的统计信息",children:"#"}),"删除时间范围内的统计信息"]}),(0,n.jsx)(e.p,{children:"温度等数值的统计信息无法调整，但您可以删除某个时间范围内的统计信息。Home Assistant 会删除与所选范围重叠的整个五分钟和每小时统计周期，包括仅部分重叠的周期。不与该范围重叠的周期会被保留。"}),(0,n.jsxs)(e.p,{children:[`:::important
`,(0,n.jsx)(e.strong,{children:"数据丢失的风险"})]}),(0,n.jsxs)(e.p,{children:["已删除的统计信息无法恢复，除非通过备份。在删除统计信息之前，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#creating-a-manual-backup",children:"创建备份"}),"，并确保您选择了正确的要删除的统计信息。"]})]}),`
`,(0,n.jsx)(e.p,{children:"要删除时间范围内的统计信息："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在统计信息所在行中，选择",(0,n.jsx)(e.strong,{children:"删除时间范围内的统计信息"}),` [mdi:delete-clock]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：",(0,n.jsx)(e.strong,{children:"删除时间范围内的统计信息"}),"对话框打开。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`选择开始和结束时间。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"对话框会显示该范围内统计信息的图表，以便您在删除之前进行检查。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：该时间范围内的统计信息已被删除。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"assist-选项卡",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist-选项卡",children:"#"}),"Assist 选项卡"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Assist"})," 选项卡让您可以测试 Assist 如何理解一句话，而无需运行任何内容。Home Assistant 会将该句子与",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/builtin_sentences/index.html",children:"内置句子"}),"、您的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/conversation/index.html#adding-custom-sentences",children:"自定义句子"}),"以及您的 自动化的",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/conversation/index.html",children:"句子触发器"}),"进行比对，并显示匹配结果。不会运行任何 动作，也不会启动任何自动化。使用它来找出 Assist 为什么不理解某个句子，或在使用新句子之前进行检查。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Assist"})," 选项卡仅测试 Home Assistant 内置的对话代理。如果您的助手使用其他对话代理（例如 AI 代理），请改为",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/troubleshooting/index.html#testing-a-sentence-with-an-assistant",children:"在调试视图中测试句子"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"测试句子",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试句子",children:"#"}),"测试句子"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_assist/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_assist.svg",alt:"Open Settings > Tools > Assist in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"语言"}),"下，选择句子的语言。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"句子"}),"下，输入句子。要一次测试多个句子，请将每个句子单独放在一行。要换行，请按 ",(0,n.jsx)(e.kbd,{children:"Shift"}),"+",(0,n.jsx)(e.kbd,{children:"Enter"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Assist"})," 选项卡不知道您正在与哪个设备对话。如果句子依赖于您的语音助手所在区域，例如_打开灯_，请添加区域，例如_打开厨房的灯_。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"解析句子"}),"，或按 ",(0,n.jsx)(e.kbd,{children:"Enter"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：显示每个句子的结果，最新的在最上面。如果 Assist 完全不理解某个句子，则会显示",(0,n.jsx)(e.strong,{children:"未匹配到意图"}),"。否则，详细信息将以 YAML 形式显示。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`检查结果的详细信息：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"match"}),"：如果 Assist 理解整个句子，则为 ",(0,n.jsx)(e.code,{children:"true"}),"。如果句子接近某个已知句子，但其中一部分不匹配（例如实体或区域的名称），则为 ",(0,n.jsx)(e.code,{children:"false"}),"。在这种情况下，",(0,n.jsx)(e.code,{children:"unmatched_slots"})," 会显示哪部分不匹配。句子旁边的 ✅ 仅表示找到了结果，因此请务必检查 ",(0,n.jsx)(e.code,{children:"match"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"source"}),"：匹配句子的来源：",(0,n.jsx)(e.code,{children:"builtin"})," 表示内置句子，",(0,n.jsx)(e.code,{children:"custom"})," 表示您的自定义句子（及其所在的 ",(0,n.jsx)(e.code,{children:"file"}),"），或 ",(0,n.jsx)(e.code,{children:"trigger"})," 表示自动化的句子触发器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"intent"}),"：句子匹配的意图名称，例如 ",(0,n.jsx)(e.code,{children:"HassTurnOn"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"slots"})," 和 ",(0,n.jsx)(e.code,{children:"details"}),"：Assist 识别出的句子部分，例如区域或实体的名称。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"targets"}),"：句子所涉及的实体。对于诸如_哪些灯开着_的问题，",(0,n.jsx)(e.code,{children:"matched: true"})," 标记其状态符合问题的实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"sentence_template"}),"：与您的句子匹配的句式模式。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要将结果保存为文件，请选择",(0,n.jsx)(e.strong,{children:"下载结果"}),"。要移除结果，请选择",(0,n.jsx)(e.strong,{children:"清除"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["例如，对于句子_办公室里哪些灯开着_，Assist 匹配意图 ",(0,n.jsx)(e.code,{children:"HassGetState"}),"，识别域 ",(0,n.jsx)(e.code,{children:"light"}),"、状态 ",(0,n.jsx)(e.code,{children:"on"})," 和区域 ",(0,n.jsx)(e.code,{children:"office"}),"，并将该区域中的灯列为目标。开着的灯被标记为 ",(0,n.jsx)(e.code,{children:"matched: true"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/docs/developer-tools/Assist.png",alt:"Assist 工具使用示例"})})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftools%2Fdev-tools.md"]={toc:[{id:"yaml-标签页",text:"YAML 标签页",depth:2},{id:"重新加载-yaml-配置",text:"重新加载 YAML 配置",depth:3},{id:"状态标签页",text:"状态标签页",depth:2},{id:"筛选实体列表",text:"筛选实体列表",depth:3},{id:"设置实体的状态",text:"设置实体的状态",depth:3},{id:"动作标签页",text:"动作标签页",depth:2},{id:"执行动作",text:"执行动作",depth:3},{id:"在-yaml-模式下执行动作",text:"在 YAML 模式下执行动作",depth:3},{id:"动作历史标签页",text:"动作历史标签页",depth:2},{id:"查看动作历史",text:"查看动作历史",depth:3},{id:"查看动作的详细信息",text:"查看动作的详细信息",depth:3},{id:"复制动作的-yaml",text:"复制动作的 YAML",depth:3},{id:"再次执行动作",text:"再次执行动作",depth:3},{id:"模板编辑器标签页",text:"模板编辑器标签页",depth:2},{id:"测试模板",text:"测试模板",depth:3},{id:"事件选项卡",text:"事件选项卡",depth:2},{id:"触发事件",text:"触发事件",depth:3},{id:"监听事件",text:"监听事件",depth:3},{id:"监听事件示例",text:"监听事件：示例",depth:4},{id:"统计选项卡",text:"统计选项卡",depth:2},{id:"修复统计问题",text:"修复统计问题",depth:3},{id:"修复统计问题-1",text:"修复统计问题",depth:4},{id:"调整统计信息",text:"调整统计信息",depth:3},{id:"调整统计信息-1",text:"调整统计信息",depth:4},{id:"删除统计信息",text:"删除统计信息",depth:3},{id:"删除统计信息-1",text:"删除统计信息",depth:4},{id:"删除时间范围内的统计信息",text:"删除时间范围内的统计信息",depth:3},{id:"assist-选项卡",text:"Assist 选项卡",depth:2},{id:"测试句子",text:"测试句子",depth:3}],title:"工具",headingTitle:"工具",frontmatter:{title:"工具",description:"使用 Home Assistant 中的工具检查您的配置、查看实体的状态，并测试动作、模板、事件和 Assist 语句。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用 Home Assistant 中的工具检查您的配置、查看实体的状态，并测试动作、模板、事件和 Assist 语句。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);