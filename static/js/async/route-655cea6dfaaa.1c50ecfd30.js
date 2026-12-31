"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jdn"],{dNx(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"设置用户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置用户",children:"#"}),"设置用户"]}),`
`,(0,n.jsxs)(s.p,{children:["使用此动作在 Z-Wave 门锁上创建或更新门禁控制用户。用户是凭证所属的人。您可以在同一次调用中通过凭证选项添加 PIN 码或密码，也可以之后使用",(0,n.jsx)(s.a,{href:"/home-assistant/actions/zwave_js.set_credential/index.html",children:"设置凭证"}),"动作添加。有些门锁只接受同时带有凭证的新用户。"]}),`
`,(0,n.jsxs)(s.p,{children:["此动作取代了较旧的",(0,n.jsx)(s.a,{href:"/home-assistant/actions/zwave_js.set_lock_usercode/index.html",children:"设置门锁用户码"}),"动作，并适用于多种传统和现代 Z-Wave 门锁。它允许您为每个用户存储多个凭证、分配用户类型，以及要求多个凭证才能解锁。"]}),`
`,(0,n.jsx)(s.p,{children:"如果您省略用户索引，集成会分配第一个可用的槽位。该动作会在响应变量中返回分配的用户索引，以及写入凭证时的凭证槽位。"}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
支持的具体功能因门锁而异。在调用其他动作之前，请使用`,(0,n.jsx)(s.a,{href:"/home-assistant/actions/zwave_js.get_credential_capabilities/index.html",children:"获取凭证能力"}),"动作来了解您的门锁支持哪些功能。"]})}),`
`,(0,n.jsx)(s.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要从自动化或脚本中创建或更新用户："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,n.jsx)(s.strong,{children:"当"}),"部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"然后执行"}),"部分，选择",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您想要控制的对象。在",(0,n.jsx)(s.strong,{children:"按目标"}),"下（参见",(0,n.jsx)(s.a,{href:"#targets",children:"目标"}),"），选择要在其上创建或更新用户的门锁。"]}),`
`,(0,n.jsxs)(s.li,{children:["在该目标显示的动作中，在 ",(0,n.jsx)(s.strong,{children:"Z-Wave"})," 下，选择",(0,n.jsx)(s.strong,{children:"设置用户"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"设置您想要使用的选项。"}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"响应变量"}),"字段中，输入一个名称来存储结果，例如 ",(0,n.jsx)(s.code,{children:"result"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"User index"})}),"（可选）：用户槽位索引。未设置时，使用第一个可用的槽位。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"User name"})}),"（可选）：用户的显示名称。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"User type"})}),"（可选）：用户类型。更新时默认为现有值，创建时默认为 general。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Credential rule"})}),"（可选）：解锁时需要出示多少个凭证，可选 single、dual 或 triple。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Active"})}),"（可选）：用户是否处于活动状态。非活动用户存在于门锁上，但在重新激活之前无法解锁。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Credential type"})}),"（可选）：与用户一起写入的凭证类型，为 pin_code 或 password。需与 Credential data 一起设置。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Credential slot"})}),"（可选）：凭证槽位索引。未设置时，使用该凭证类型的第一个可用槽位；对于无法在没有凭证的情况下存储用户的门锁，则使用用户自己的槽位（用户 ID）。在这类门锁上，向现有用户写入凭证会替换该用户的凭证。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Credential data"})}),"（可选）：凭证数据，例如 PIN 数字或密码字符串。需与 Credential type 一起设置。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"可用的用户类型有："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"general"}),"：可以操作门锁。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"programming"}),"：可以对设备进行编程、管理用户并操作门锁。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"non_access"}),"：会被识别，但无法打开门锁（仅发送事件）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"duress"}),"：可以打开门锁，但会向集线器发送警报。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"disposable"}),"：只能打开门锁一次，之后被禁用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"expiring"}),"：可以操作门锁。首次使用后经过设定的时间即被禁用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"remote_only"}),"：只能远程操作门锁。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，此动作称为 ",(0,n.jsx)(s.code,{children:"zwave_js.set_user"}),"。将结果存储在响应变量中，以便在后续步骤中使用分配的用户索引："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: zwave_js.set_user"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: lock.front_door"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    user_name: "Jane"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    user_type: general"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    credential_rule: single"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: result"})})]})})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"要在一次调用中创建用户及其 PIN 码："}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: zwave_js.set_user"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: lock.front_door"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    user_name: "Jane"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    user_type: general"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    credential_type: pin_code"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    credential_data: "0123"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: result"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"user_id"})}),"（",(0,n.jsx)(s.code,{children:"integer"}),"，可选）：用户槽位索引。未设置时，使用第一个可用的槽位。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"user_name"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：用户的显示名称。省略时，更新时保留现有名称，创建时留空。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"user_type"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：用户类型。更新时默认为现有值，创建时默认为 general。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"credential_rule"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：解锁时需要出示多少个凭证，可选 single、dual 或 triple。更新时默认为现有值，创建时默认为门锁的默认值。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"active"})}),"（",(0,n.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(s.code,{children:"true"}),"）：用户是否处于活动状态。非活动用户存在于门锁上，但在重新激活之前无法解锁。更新时默认为现有值，创建时默认为 true。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"credential_type"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：与用户一起写入的凭证类型，为 pin_code 或 password。必须与 credential_data 一起提供。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"credential_slot"})}),"（",(0,n.jsx)(s.code,{children:"integer"}),"，可选）：凭证槽位索引。未设置时，使用该凭证类型的第一个可用槽位；对于无法在没有凭证的情况下存储用户的门锁，则使用用户自己的槽位（用户 ID）。在这类门锁上，向现有用户写入凭证会替换该用户的凭证。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"credential_data"})}),"（",(0,n.jsx)(s.code,{children:"string"}),'，可选）：凭证数据，例如 PIN 数字或密码字符串。必须与 credential_type 一起提供。在 YAML 中始终为该值加引号，例如 "0123"，以保留前导零并防止其被读取为数字。PIN 码只能使用数字。']}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{id:"targets"}),`
`,(0,n.jsx)(s.a,{id:"targets-of-the-action"})]}),`
`,(0,n.jsxs)(s.h2,{id:"动作的目标",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,n.jsx)(s.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 lock 实体 运行动作。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：一个特定的 lock 实体，例如 ",(0,n.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备"}),"：属于某设备的所有 lock 实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 lock 实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 lock 实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 lock 实体。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,n.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["要排除其中某些实体，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 lock 实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"响应数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,n.jsxs)(s.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["响应以门锁实体为键。每个条目包含分配的用户索引和凭证槽位，当同一次调用中未写入凭证时，凭证槽位为 ",(0,n.jsx)(s.code,{children:"null"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"lock.front_door"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  user_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  credential_slot"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"谨记",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#谨记",children:"#"}),"谨记"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["用户是一个人；凭证是一个 PIN 码或密码。可以在一次调用中创建用户及其第一个凭证，也可以先创建用户，然后使用",(0,n.jsx)(s.a,{href:"/home-assistant/actions/zwave_js.set_credential/index.html",children:"设置凭证"}),"添加凭证。当添加用户时要求必须带有凭证的门锁，会对不带凭证的调用返回“此设备在添加用户时需要凭证”。"]}),`
`,(0,n.jsxs)(s.li,{children:["用户名称的最大长度以及支持的用户类型和凭证规则因门锁而异。请使用",(0,n.jsx)(s.a,{href:"/home-assistant/actions/zwave_js.get_credential_capabilities/index.html",children:"获取凭证能力"}),"动作进行检查。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"亲自试一试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,n.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/zwave_js.set_credential/index.html",children:"设置凭据"}),"：为 Z-Wave 门锁上的现有用户添加或更新 PIN 码或密码。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/zwave_js.delete_user/index.html",children:"删除用户"}),"：从 Z-Wave 门锁中删除一个门禁用户及其所有凭证。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/zwave_js.get_users/index.html",children:"获取用户"}),"：列出 Z-Wave 门锁上的所有访问控制用户及其凭证引用。"]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fzwave_js.set_user.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"响应数据",text:"响应数据",depth:2},{id:"谨记",text:"谨记",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"设置用户",headingTitle:"设置用户",frontmatter:{title:"设置用户",action:"zwave_js.set_user",domain:"zwave_js",response:"required",description:"在 Z-Wave 门锁上创建或更新门禁控制用户。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["zwave_js.set_credential","zwave_js.delete_user","zwave_js.get_users"],search:!1},description:"在 Z-Wave 门锁上创建或更新门禁控制用户。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);