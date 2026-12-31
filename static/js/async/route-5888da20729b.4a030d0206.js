"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["33i"],{SmY(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function t(s){let e={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",h3:"h3","iconify-icon":"iconify-icon",img:"img",li:"li",ol:"ol",p:"p",path:"path",pre:"pre",span:"span",strong:"strong",svg:"svg",ul:"ul",...r.R(),...s.components},n=e["iconify-icon"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"教程创建你的第一个自动化",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#教程创建你的第一个自动化",children:"#"}),"教程：创建你的第一个自动化"]}),`
`,(0,i.jsx)(e.p,{children:"现在你的设备已经连接好了，可以让它们发挥作用了。自动化能让你的家自主响应各种情况：太阳落山时开灯、所有人离开时调低暖气，或者睡前提醒你关闭车库门。你将使用可视化自动化编辑器来构建它们，因此无需编写任何代码即可跟随本教程操作。"}),`
`,(0,i.jsx)(e.p,{children:"在本教程中，你将创建两个自动化：一个在日落前开灯，另一个在工作日的前一晚稍晚时调暗灯光。"}),`
`,(0,i.jsxs)(e.h2,{id:"在日落前开灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在日落前开灯",children:"#"}),"在日落前开灯"]}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["你已经",(0,i.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"安装了 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["你已经完成了",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/index.html",children:"入门引导步骤"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["你已经按照",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/integration/index.html",children:"添加集成"}),"的步骤操作。"]}),`
`,(0,i.jsxs)(e.li,{children:[`你有一个已集成到 Home Assistant 的灯。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果你还没有灯，并且不确定买什么，可以试试 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/hue/index.html",children:"Philips Hue"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/nanoleaf/index.html",children:"Nanoleaf"}),"，或支持 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/wled/index.html",children:"WLED"})," 的产品。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["你的灯已分配到某个 区域，这样你可以一次性打开房间里的所有灯。欲了解更多，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html",children:"区域（Areas）"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"在日落前自动开灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在日落前自动开灯",children:"#"}),"在日落前自动开灯"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(e.strong,{children:"Create automation"})," > ",(0,i.jsx)(e.strong,{children:"Create new automation"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：会打开一个空的自动化。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`定义什么启动自动化。这就是 触发器。
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"When"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add trigger"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(e.strong,{children:"Sunset"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Offset"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Before"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Duration"})," 下，输入 30 分钟。"]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：自动化将在日落前 30 分钟启动。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`定义自动化做什么。这就是 动作。
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Then do"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add action"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(e.strong,{children:"Turn on light"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Targets"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Add target"}),`，然后选择你的灯所在的区域。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如，选择 ",(0,i.jsx)(e.strong,{children:"Living room"})," 以打开客厅里的所有灯。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要保存自动化，选择 ",(0,i.jsx)(e.strong,{children:"Save"}),"。输入名称，以及可选的描述，然后再次选择 ",(0,i.jsx)(e.strong,{children:"Save"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`选择一个具体的名称，这样即使你有很多自动化，也能找到它。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如，",(0,i.jsx)(e.code,{children:"Turn on living room lights before sunset"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["结果：自动化将在日落前 30 分钟打开灯。想立即看到效果，可以",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#testing-your-automation",children:"测试你的自动化"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在工作日的前一晚调暗灯光",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在工作日的前一晚调暗灯光",children:"#"}),"在工作日的前一晚调暗灯光"]}),`
`,(0,i.jsx)(e.p,{children:"此自动化在工作日的前一晚的特定时间调暗灯光，但仅当灯处于开启状态时。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["你已经",(0,i.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"安装了 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["你已经完成了",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/index.html",children:"入门引导步骤"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["你已经按照",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/integration/index.html",children:"添加集成"}),"的步骤操作。"]}),`
`,(0,i.jsx)(e.li,{children:"你有一个已集成到 Home Assistant 的可调光灯。"}),`
`,(0,i.jsxs)(e.li,{children:["你已经设置了 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/workday/index.html",children:"Workday"})," 集成，并将 ",(0,i.jsx)(e.strong,{children:"Offset"})," 设置为 ",(0,i.jsx)(e.code,{children:"1"}),"，这样其传感器就能显示明天是否为工作日。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"在工作日的前一晚调暗灯光-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在工作日的前一晚调暗灯光-1",children:"#"}),"在工作日的前一晚调暗灯光"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(e.strong,{children:"Create automation"})," > ",(0,i.jsx)(e.strong,{children:"Create new automation"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：会打开一个空的自动化。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`设置自动化启动的时间。
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"When"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add trigger"})," > ",(0,i.jsx)(e.strong,{children:"Time"})," > ",(0,i.jsx)(e.strong,{children:"Time"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[`选择一个固定时间，并输入该时间。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如，",(0,i.jsx)(e.code,{children:"21:45"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`添加一个 条件，使自动化仅在工作日的前一晚继续执行。
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"And if"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add condition"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(e.strong,{children:"State"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Entity"})," 中，选择你的工作日传感器。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"State"})," 中，选择 ",(0,i.jsx)(e.strong,{children:"On"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["确保仅在灯开启时才调暗。为此，请使用 ",(0,i.jsx)(e.strong,{children:"If-then"}),` 构建块。
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Then do"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add action"})," > ",(0,i.jsx)(e.strong,{children:"Blocks"})," > ",(0,i.jsx)(e.strong,{children:"If-then"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"If"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Add condition"}),"，然后搜索并选择 ",(0,i.jsx)(e.strong,{children:"State"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Entity"})," 中，选择你的灯。在 ",(0,i.jsx)(e.strong,{children:"State"})," 中，选择 ",(0,i.jsx)(e.strong,{children:"On"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["结果：",(0,i.jsx)(e.strong,{children:"Then"})," 下的动作仅在灯开启时才会运行。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`定义如何调暗灯光。
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Then"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Add action"}),"，然后搜索并选择 ",(0,i.jsx)(e.strong,{children:"Turn on light"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Targets"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Add target"}),"，然后选择你的灯。"]}),`
`,(0,i.jsxs)(e.li,{children:["设置 ",(0,i.jsx)(e.strong,{children:"Brightness"}),"。根据你的灯，你还可以设置 ",(0,i.jsx)(e.strong,{children:"Color temperature"})," 或 ",(0,i.jsx)(e.strong,{children:"Color"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要保存自动化，选择 ",(0,i.jsx)(e.strong,{children:"Save"}),"。输入名称，以及可选的描述，然后再次选择 ",(0,i.jsx)(e.strong,{children:"Save"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如，",(0,i.jsx)(e.code,{children:"Dim living room light the night before a workday"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#testing-your-automation",children:"测试你的自动化"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/presence-detection/",className:"link-card next-step",children:`
    `}),(0,i.jsxs)(e.div,{className:"material-card text",children:[(0,i.jsxs)(e.a,{href:"/home-assistant/getting-started/presence-detection/",className:"link-card next-step",children:[`
        `,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(n,{inline:"",icon:""}),"  Presence detection"]}),`
        `,(0,i.jsx)(e.svg,{viewBox:"0 0 24 24",children:(0,i.jsx)(e.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"</div>"})})})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果你在完成本教程后想了解更多关于自动化的内容，请参阅以下页面："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html",children:"触发器（Triggers）"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/condition/index.html",children:"条件（Conditions）"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/action/index.html",children:"动作（Actions）"})}),`
`]})]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fgetting-started%2Fautomation.md"]={toc:[{id:"在日落前开灯",text:"在日落前开灯",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"在日落前自动开灯",text:"在日落前自动开灯",depth:3},{id:"在工作日的前一晚调暗灯光",text:"在工作日的前一晚调暗灯光",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"在工作日的前一晚调暗灯光-1",text:"在工作日的前一晚调暗灯光",depth:3}],title:"教程：创建你的第一个自动化",headingTitle:"教程：创建你的第一个自动化",frontmatter:{title:"教程：创建你的第一个自动化",description:"使用可视化编辑器构建你的第一个 Home Assistant 自动化，无需编写代码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用可视化编辑器构建你的第一个 Home Assistant 自动化，无需编写代码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);