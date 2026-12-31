"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5cq"],{Np1(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),a=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"订购药品",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#订购药品",children:"#"}),"订购药品"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"订购药品"}),"（Order medication）动作会在一家 Farmad 药店订购一件产品。订单在取货时付款。只有拥有管理员权限的用户才能运行此动作。"]}),`
`,(0,r.jsxs)(e.p,{children:["以 CNK 代码的形式提供产品，CNK 是标识产品的七位数字代码。使用",(0,r.jsx)(e.a,{href:"/home-assistant/actions/mijn_farmad_apotheek.search_medication/index.html",children:"搜索药品"}),"动作来查找产品的 CNK 代码。已经出现在您的订单历史中的 CNK 代码无需搜索即可订购。"]}),`
`,(0,r.jsxs)(e.p,{children:["此动作不支持目标。您需要通过",(0,r.jsx)(e.strong,{children:"药房"}),"（Pharmacy）字段选择药房，而不是选择区域、设备、实体或标签。"]}),`
`,(0,r.jsx)(a.P,{type:"caution",title:"Caution",children:(0,r.jsx)(e.p,{children:`
订购会在您的药店下达真实订单。如果动作报告订单无法确认，请先查看 Mijn Farmad Apotheek 应用，然后再重新调用。订单可能已经成功下达，再次调用可能会导致同一产品被订购两次。`})}),`
`,(0,r.jsx)(e.p,{children:"此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。"}),`
`,(0,r.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(e.p,{children:"要在自动化或脚本中订购产品："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择",(0,r.jsx)(e.strong,{children:"创建自动化"})," > ",(0,r.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您正在设置新的自动化，请在",(0,r.jsx)(e.strong,{children:"当"}),"（When）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"然后执行"}),"（Then do）部分，选择",(0,r.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,r.jsx)(e.strong,{children:"Mijn Farmad Apotheek: Order medication"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"产品"}),"（Product）下，输入要订购产品的 CNK 代码。"]}),`
`,(0,r.jsxs)(e.li,{children:["设置",(0,r.jsx)(e.strong,{children:"数量"}),"（Quantity），即要订购的包装数量。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"药房"}),"（Pharmacy）下，输入要订购药房的 APB 号码，例如 ",(0,r.jsx)(e.code,{children:"343602"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：为药剂师输入",(0,r.jsx)(e.strong,{children:"备注"}),"（Comment）。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：在",(0,r.jsx)(e.strong,{children:"响应变量"}),"（Response variable）字段中，输入一个名称来存储订单详情，例如 ",(0,r.jsx)(e.code,{children:"order_result"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Product"})}),"（必需）：要订购产品的 CNK 代码。使用搜索药品动作来查找产品的 CNK 代码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Quantity"})}),"（可选）：要订购的包装数量。最小值为 1。默认值为 1。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Pharmacy"})}),"（必需）：要订购药房的 APB 号码，例如 ",(0,r.jsx)(e.code,{children:"343602"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Comment"})}),"（可选）：给药剂师的备注。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，此动作引用为 ",(0,r.jsx)(e.code,{children:"mijn_farmad_apotheek.order_medication"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: mijn_farmad_apotheek.order_medication"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    product: "3093242"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    apb: "343602"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    comment: "I will pick the order up on Saturday."'})})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这将在 APB 号码为 343602 的药房订购一件 CNK 代码为 3093242 的产品（默认一件包装），并附带给药剂师的备注。"}),`
`,(0,r.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsx)(e.p,{children:"YAML 有时会为更复杂的使用场景提供 UI 中不可用的额外选项。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"product"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：要订购产品的 CNK 代码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"quantity"})}),"（",(0,r.jsx)(e.code,{children:"integer"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"1"}),"）：要订购的包装数量。最小值为 1。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"apb"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：要订购药房的 APB 号码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"comment"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：给药剂师的备注。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"响应数据",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,r.jsxs)(e.p,{children:["此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"该动作返回："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"basket_id"}),"：在药店的订单 ID。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"description"}),"：产品名称，为荷兰语。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"须知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"当您在药店的草稿购物篮中仍有产品或备注时，该动作会拒绝订购。如果之前的订单无法确认，请先查看订单历史，如果其状态仍不明确，请联系药房。一旦确认订单未下达，您可以在 Mijn Farmad Apotheek 应用中提交该草稿，或者清除草稿后重新运行动作。"}),`
`,(0,r.jsx)(e.li,{children:"每个订单只包含一件产品。要订购多件产品，请为每件产品调用一次该动作。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"亲自试一试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,r.jsx)(a.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化每月订购一件产品",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化每月订购一件产品",children:"#"}),"自动化：每月订购一件产品"]}),`
`,(0,r.jsxs)(e.p,{children:["此自动化按每月计划订购一件已知产品，并附带给药剂师的备注。请先创建一个日历，例如使用",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/local_calendar/index.html",children:"本地日历"}),"集成，并添加一个在每月第一天 09:00 重复的事件。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：日历事件开始
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"日历"}),"：Medication orders（",(0,r.jsx)(e.code,{children:"calendar.medication_orders"}),"）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：Mijn Farmad Apotheek: Order medication
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"产品"}),"：3093242"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"数量"}),"：2"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"药房"}),"：343602"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：For monthly pickup"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"每月订购一件产品的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Order a product every month"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  description: "Orders two packages of a known product every month."'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: calendar.event_started"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: calendar.medication_orders"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: mijn_farmad_apotheek.order_medication"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        product: "3093242"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        quantity: 2"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        apb: "343602"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        comment: "For monthly pickup"'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化当库存不足时订购产品",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当库存不足时订购产品",children:"#"}),"自动化：当库存不足时订购产品"]}),`
`,(0,r.jsxs)(e.p,{children:["此自动化在您在 Home Assistant 中跟踪的库存不足时订购一件已知产品。请先创建一个数字辅助元素，例如 ",(0,r.jsx)(e.code,{children:"input_number.paracetamol_boxes"}),"，并将其设置为您剩余的包装数量。每次取用一包时减少该数字。当数字达到零时，自动化会订购新的一包。一个条件可防止自动化在重启后、库存仍显示为零时再次订购。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：数值状态：Paracetamol boxes 低于 1"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"条件"}),"：库存从某个数字变化而来，而不是从不可用状态变化而来"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：Mijn Farmad Apotheek: Order medication
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"产品"}),"：3093242"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"药房"}),"：343602"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"库存不足时订购的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Order a product when the supply runs low"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  description: "Orders a new package when the supply reaches zero."'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: input_number.paracetamol_boxes"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 1"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - >-"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {{ trigger.from_state is not none"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      and is_number(trigger.from_state.state) }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: mijn_farmad_apotheek.order_medication"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        product: "3093242"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        apb: "343602"'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(a.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/actions/mijn_farmad_apotheek.search_medication/index.html",children:"搜索药品"}),"：通过产品名称或 CNK 搜索 Farmad 药房的目录，并返回最多 25 个匹配的产品。"]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fmijn_farmad_apotheek.order_medication.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"须知",text:"须知",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化每月订购一件产品",text:"自动化：每月订购一件产品",depth:3},{id:"自动化当库存不足时订购产品",text:"自动化：当库存不足时订购产品",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"订购药品",headingTitle:"订购药品",frontmatter:{title:"订购药品",action:"mijn_farmad_apotheek.order_medication",domain:"mijn_farmad_apotheek",response:"optional",description:"在一家 Farmad 药店订购一件产品。药品在取货时付款。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",since:2026.11,related_actions:["mijn_farmad_apotheek.search_medication"],search:!1},description:"在一家 Farmad 药店订购一件产品。药品在取货时付款。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:d})}}]);