"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["a9h"],{GOC(e,s,i){i.N(s);var n=i.r("X1"),t=i.r("l");function r(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"shopping-list",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shopping-list",children:"#"}),"Shopping list"]}),`
`,(0,n.jsxs)(s.p,{children:["The ",(0,n.jsx)(s.strong,{children:"Shopping list"}),` integration keeps a shopping list in Home Assistant.
During onboarding, Home Assistant sets it up for you.
The list is a to-do entity called `,(0,n.jsx)(s.strong,{children:"Shopping list"}),"."]}),`
`,(0,n.jsxs)(s.p,{children:["You find the list on the ",(0,n.jsx)(s.strong,{children:"To-do lists"}),` dashboard in the sidebar.
To show it on another dashboard, add a `,(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/todo-list/index.html",children:"To-do list card"}),`.
With `,(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"}),`, you can add items with your voice.
For example, say "Add eggs to my shopping list."`]}),`
`,(0,n.jsxs)(s.p,{children:[`The Shopping list integration has one list, and you can set it up only once.
For more lists, add the `,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/local_todo/index.html",children:"Local to-do"})," integration, once for each list."]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Shopping list integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=shopping_list",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=shopping_list",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Shopping list"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"在自动化中使用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用",children:"#"}),"在自动化中使用"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant fires a ",(0,n.jsx)(s.code,{children:"shopping_list_updated"}),` event when the list or an item on it changes.
An automation can react to this event.
For example, it can send a notification when someone adds an item to the list.
When you select the notification in the `,(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion app"}),", it opens the list."]}),`
`,(0,n.jsx)(s.p,{children:"The event has the following data:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"action"}),`: What changed. It has one of the following values:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"add"}),": A new item is added."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"update"}),": An item is updated (unless using the ",(0,n.jsx)(s.code,{children:"shopping_list.complete_item"})," action, or one of the whole list actions)."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"complete"}),": An item is completed (using the ",(0,n.jsx)(s.code,{children:"shopping_list.complete_item"})," action only)."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"remove"}),": An item is removed."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"clear"}),": The completed items are removed from the list."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"sorted"}),": The items are sorted by name."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"reorder"}),": An item is moved to another place in the list."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"update_list"}),": All items are updated, for example with the ",(0,n.jsx)(s.code,{children:"shopping_list.complete_all"})," or ",(0,n.jsx)(s.code,{children:"shopping_list.incomplete_all"})," actions."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"item"}),": The item that changed. For the ",(0,n.jsx)(s.code,{children:"clear"}),", ",(0,n.jsx)(s.code,{children:"sorted"}),", ",(0,n.jsx)(s.code,{children:"reorder"}),", and ",(0,n.jsx)(s.code,{children:"update_list"}),` actions, the event has no item. The item has the following data:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"item.id"}),": The unique ID of the item."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"item.name"}),": The text of the item, for example ",(0,n.jsx)(s.code,{children:"Milk"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"item.complete"}),": ",(0,n.jsx)(s.code,{children:"true"})," if the item is marked as complete, otherwise ",(0,n.jsx)(s.code,{children:"false"}),"."]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify on new shopping list item"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" shopping_list_updated"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "add"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.event.data.item.name }} has been added to the shopping list"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        clickAction"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/todo?entity_id=todo.shopping_list"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        url"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/todo?entity_id=todo.shopping_list"'})]})]})})})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fshopping_list.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"在自动化中使用",text:"在自动化中使用",depth:2}],title:"Shopping list",headingTitle:"Shopping list",frontmatter:{title:"Shopping list",ha_release:.5,ha_domain:"shopping_list",ha_category:["Shopping & groceries"],ha_iot_class:"Local Push",ha_quality_scale:"internal",ha_config_flow:!0,ha_platforms:["todo"],description:"在 Home Assistant 中保存购物清单，并可通过仪表盘、语音或自动化添加物品。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中保存购物清单，并可通过仪表盘、语音或自动化添加物品。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:o})}}]);