"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yag"],{j6(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"remember-the-milk",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remember-the-milk",children:"#"}),"Remember The Milk"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Remember The Milk"})," 集成 集成将您的 ",(0,r.jsx)(s.a,{href:"https://www.rememberthemilk.com",rel:"noopener noreferrer",target:"_blank",children:"Remember The Milk"}),"（",(0,r.jsx)(s.abbr,{title:"Remember The Milk",children:"RTM"}),"）账户连接到 Home Assistant。您的 RTM 列表会以",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/todo/index.html",children:"待办事项列表"}),"的形式显示在 Home Assistant 中，因此您可以从",(0,r.jsx)(s.strong,{children:"待办事项列表"}),"仪表盘或",(0,r.jsxs)(s.a,{href:"/home-assistant/dashboards/todo-list/index.html",children:[(0,r.jsx)(s.strong,{children:"待办事项列表"}),"卡片"]}),"管理列表项，并通过自动化添加任务。该集成支持连接多个 Remember The Milk 账户。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"您需要一个 Remember The Milk 账户、一个 API 密钥和一个共享密钥。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["登录您的 ",(0,r.jsx)(s.a,{href:"https://www.rememberthemilk.com",rel:"noopener noreferrer",target:"_blank",children:"Remember The Milk 账户"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["申请 ",(0,r.jsx)(s.a,{href:"https://www.rememberthemilk.com/services/api/keys.rtm",rel:"noopener noreferrer",target:"_blank",children:"API 密钥"}),"。密钥获批后，您还会收到一个共享密钥。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Remember The Milk service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=remember_the_milk",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=remember_the_milk",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Remember The Milk"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API key"})}),"：您的 Remember The Milk API 应用的 API 密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Shared secret"})}),"：您的 Remember The Milk API 应用的共享密钥。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["输入 API 密钥和共享密钥后，Home Assistant 会显示一个",(0,r.jsx)(s.strong,{children:"授权"}),"链接。选择该链接，在 Remember The Milk 网站上允许 Home Assistant 访问您的 Remember The Milk 账户。完成授权后，返回 Home Assistant 并选择",(0,r.jsx)(s.strong,{children:"提交"}),"以完成设置。"]}),`
`,(0,r.jsx)(s.p,{children:"要连接多个账户，请为每个 Remember The Milk 账户再次添加该集成。"}),`
`,(0,r.jsxs)(s.h2,{id:"待办事项列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#待办事项列表",children:"#"}),"待办事项列表"]}),`
`,(0,r.jsxs)(s.p,{children:["您的每个 Remember The Milk 列表都会在 Home Assistant 中显示为一个",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/todo/index.html",children:"待办事项列表"}),"实体。您可以从",(0,r.jsxs)(s.a,{href:"/home-assistant/dashboards/todo-list/index.html",children:[(0,r.jsx)(s.strong,{children:"待办事项列表"}),"仪表盘卡片"]}),"查看和管理您的列表。"]}),`
`,(0,r.jsx)(s.p,{children:"您的列表会与 Remember The Milk 账户双向保持同步。在 Home Assistant 中创建、重命名或删除列表会反映到您的 RTM 账户中，反之亦然。智能列表、已归档列表、已锁定列表和已删除列表不会同步。"}),`
`,(0,r.jsx)(s.p,{children:"每个待办事项列表项支持摘要、可选的截止日期或截止日期和时间，以及可选的描述。"}),`
`,(0,r.jsxs)(s.h3,{id:"添加列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加列表",children:"#"}),"添加列表"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(s.strong,{children:"Remember The Milk"})," 集成。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"添加列表"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"输入列表名称。您的 Remember The Milk 账户中也会创建一个同名的新列表。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"重命名列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重命名列表",children:"#"}),"重命名列表"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(s.strong,{children:"Remember The Milk"})," 集成。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要重命名的列表旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,r.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"输入新名称。该列表在您的 Remember The Milk 账户中也会被重命名。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"移除列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除列表",children:"#"}),"移除列表"]}),`
`,(0,r.jsx)(s.p,{children:"在 Home Assistant 中移除列表也会将其从您的 Remember The Milk 账户中删除。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(s.strong,{children:"Remember The Milk"})," 集成。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要移除的列表旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,r.jsx)(s.strong,{children:"删除"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsxs)(s.p,{children:["下面是一个自动化示例：当 ",(0,r.jsx)(s.code,{children:"sensor.mysensor"})," 为 ",(0,r.jsx)(s.code,{children:"on"})," 时创建一个新任务，并在传感器报告 ",(0,r.jsx)(s.code,{children:"off"})," 时完成该任务。这样可以提醒您将其关闭。通过使用 ",(0,r.jsx)(s.code,{children:"entity_id"})," 作为任务的 ID，您也可以将同一规则用于多个传感器。"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Match fan to ceiling light"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: sensor.mysensor"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          to: "on"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: remember_the_milk.my_rtm_username_create_task"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            name: "Please switch off {{ trigger.entity_id }}"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            id: "{{ trigger.entity_id }}"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: sensor.mysensor"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          to: "off"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: remember_the_milk.my_rtm_username_complete_task"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            id: "{{ trigger.entity_id }}"'})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"免责声明",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#免责声明",children:"#"}),"免责声明"]}),`
`,(0,r.jsx)(s.p,{children:"此集成使用了 Remember The Milk API，但并未获得 Remember The Milk 的认可或认证。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fremember_the_milk.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"待办事项列表",text:"待办事项列表",depth:2},{id:"添加列表",text:"添加列表",depth:3},{id:"重命名列表",text:"重命名列表",depth:3},{id:"移除列表",text:"移除列表",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"免责声明",text:"免责声明",depth:2}],title:"Remember The Milk",headingTitle:"Remember The Milk",frontmatter:{title:"Remember The Milk",ha_release:.57,ha_domain:"remember_the_milk",related:[{docs:"/integrations/todo"},{title:"待办事项列表集成文档"},{docs:"/integrations/#to-do-list"},{title:"待办事项列表集成列表"},{docs:"/dashboards/todo-list/"},{title:"待办事项列表卡片"}],ha_integration_type:"service",ha_category:["Calendars & to-dos"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@MartinHjelmare"],ha_platforms:["todo"],description:"在 Home Assistant 中使用 Remember The Milk 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 Remember The Milk 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);