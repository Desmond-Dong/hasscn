"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["umw"],{WAq(e,s,i){i.N(s);var n=i.r("X1"),t=i.r("l"),r=i.r("A");function h(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"switch",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch",children:"#"}),"Switch"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"开关"}),"（Switch）集成 管理开关实体（entity）的状态，并允许您控制它们。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"为您的每个开关维护一个状态。"}),`
`,(0,n.jsxs)(s.li,{children:["注册 ",(0,n.jsx)(s.code,{children:"switch.turn_on"}),"、",(0,n.jsx)(s.code,{children:"switch.turn_off"})," 和 ",(0,n.jsx)(s.code,{children:"switch.toggle"})," 动作来控制开关。"]}),`
`]}),`
`,(0,n.jsxs)(r.P,{type:"note",title:"Note",children:[(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.strong,{children:"构建块集成"})]}),(0,n.jsx)(s.p,{children:"此 switch 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 switch 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 switch 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(s.h2,{id:"开关状态",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关状态",children:"#"}),"开关状态"]}),`
`,(0,n.jsx)(s.p,{children:"开关实体可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，以及 Home Assistant 存储该状态时的形式。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"开启"}),"（",(0,n.jsx)(s.code,{children:"on"}),"）：开关已打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"关闭"}),"（",(0,n.jsx)(s.code,{children:"off"}),"）：开关已关闭。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"此外，实体还可以具有以下状态："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"不可用"}),"（",(0,n.jsx)(s.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"未知"}),"（",(0,n.jsx)(s.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"设备类型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类型",children:"#"}),"设备类型"]}),`
`,(0,n.jsx)(s.p,{children:"设备类型（device class）告诉 Home Assistant 一个开关是否控制电源插座。Home Assistant 使用设备类型来选择图标。Google Home、Alexa 和 Apple Home 使用设备类型将插座显示为插座或智能插头。"}),`
`,(0,n.jsx)(s.p,{children:"提供该开关的集成会设置设备类型。"}),`
`,(0,n.jsxs)(s.h3,{id:"自动化和模板中的设备类型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和模板中的设备类型",children:"#"}),"自动化和模板中的设备类型"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"自动化：设备类型不会改变开关在自动化中的工作方式。"}),`
`,(0,n.jsxs)(s.li,{children:["模板：设备类型是实体的 ",(0,n.jsx)(s.code,{children:"device_class"})," 属性。请使用存储的值，例如 ",(0,n.jsx)(s.code,{children:"outlet"}),"。例如，您可以",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类型查找实体"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"可用设备类型列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类型列表",children:"#"}),"可用设备类型列表"]}),`
`,(0,n.jsx)(s.p,{children:"没有设备类型的开关是通用开关，默认显示 [mdi:toggle-switch-variant]。"}),`
`,(0,n.jsx)(s.p,{children:"每一项都显示了您在 Home Assistant 界面中看到的名称，以及 Home Assistant 存储该设备类型时的形式。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["[mdi:power-plug] ",(0,n.jsx)(s.strong,{children:"插座"}),"（",(0,n.jsx)(s.code,{children:"outlet"}),"）：用于电源插座的开关。"]}),`
`,(0,n.jsxs)(s.li,{children:["[mdi:toggle-switch-variant] ",(0,n.jsx)(s.strong,{children:"开关"}),"（",(0,n.jsx)(s.code,{children:"switch"}),"）：通用开关。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"更改开关的设备类型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改开关的设备类型",children:"#"}),"更改开关的设备类型"]}),`
`,(0,n.jsx)(s.p,{children:"如果一个开关控制的是插座或智能插头，但显示为开关，或者相反，您可以更改其设备类型。"}),`
`,(0,n.jsxs)(s.p,{children:["只有当开关具有唯一 ID 时，您才能在 UI 中更改设备类型。没有唯一 ID 的开关会在其实体设置中显示一条消息。对于此类开关，您可以通过",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#customizing-an-entity-in-yaml",children:"自定义"}),"在 YAML 中更改设备类型。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open 设置 > 设备与服务 > 实体 in your Home Assistant instance."})})," 并选择该开关。"]}),`
`,(0,n.jsxs)(s.li,{children:["在右上角，选择 ",(0,n.jsx)(s.strong,{children:"设置"})," [mdi:cog-outline]。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"显示为"})," 下，选择 ",(0,n.jsx)(s.strong,{children:"开关"})," 或 ",(0,n.jsx)(s.strong,{children:"插座"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["其他选项（例如 ",(0,n.jsx)(s.strong,{children:"灯"})," 或 ",(0,n.jsx)(s.strong,{children:"风扇"}),"）不会更改设备类型。相反，Home Assistant 会创建一个该类型的新实体并隐藏该开关。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/switch_as_x/index.html",children:"更改开关的设备类型"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"更新"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：开关将显示匹配的图标，除非您已为该开关设置了自定义图标。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"触发器列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(s.h2,{id:"条件列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fswitch.md"]={toc:[{id:"开关状态",text:"开关状态",depth:2},{id:"设备类型",text:"设备类型",depth:2},{id:"自动化和模板中的设备类型",text:"自动化和模板中的设备类型",depth:3},{id:"可用设备类型列表",text:"可用设备类型列表",depth:3},{id:"更改开关的设备类型",text:"更改开关的设备类型",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Switch",headingTitle:"Switch",frontmatter:{title:"Switch",ha_release:.7,ha_domain:"switch",related:[{docs:"/docs/configuration/customizing-entities/"},{title:"自定义设备"},{docs:"/dashboards/"},{title:"仪表盘"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],ha_platforms:["light"],description:"关于如何在 Home Assistant 中设置开关的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中设置开关的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);