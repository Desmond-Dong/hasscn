"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uab"],{gsQ(e,i,s){s.N(i);var r=s.r("X1"),d=s.r("l"),n=s.r("A");function h(e){let i={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...d.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"humidifier",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#humidifier",children:"#"}),"Humidifier"]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.strong,{children:"加湿器（Humidifier）"}),"集成用于控制和监测加湿器、除湿器和恒湿器（hygrostat）设备。"]}),`
`,(0,r.jsxs)(n.P,{type:"note",title:"Note",children:[(0,r.jsxs)(i.p,{children:[`
`,(0,r.jsx)(i.strong,{children:"构建块集成"})]}),(0,r.jsx)(i.p,{children:"此 humidifier 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,r.jsx)(i.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 humidifier 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,r.jsx)(i.p,{children:"如果您的某个集成具有此构建块，本页面将记录 humidifier 构建块所提供的功能。"})]}),`
`,(0,r.jsxs)(i.h2,{id:"加湿器状态",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器状态",children:"#"}),"加湿器状态"]}),`
`,(0,r.jsx)(i.p,{children:"加湿器实体可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"开启"}),"（",(0,r.jsx)(i.code,{children:"on"}),"）：加湿器已打开。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"关闭"}),"（",(0,r.jsx)(i.code,{children:"off"}),"）：加湿器已关闭。"]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"此外，实体还可以具有以下状态："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"不可用"}),"（",(0,r.jsx)(i.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"未知"}),"（",(0,r.jsx)(i.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"设备类别",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类别",children:"#"}),"设备类别"]}),`
`,(0,r.jsx)(i.p,{children:"设备类别（device class）告诉 Home Assistant 设备是向空气中增加湿度还是移除湿度。Google Home 和 Apple Home 使用设备类别将设备显示为加湿器或除湿器。"}),`
`,(0,r.jsx)(i.p,{children:"提供加湿器的集成会设置设备类别。"}),`
`,(0,r.jsxs)(i.h3,{id:"自动化和模板中的设备类别",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和模板中的设备类别",children:"#"}),"自动化和模板中的设备类别"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"自动化：设备类别不会改变加湿器在自动化中的工作方式。"}),`
`,(0,r.jsxs)(i.li,{children:["模板：设备类别是实体的 ",(0,r.jsx)(i.code,{children:"device_class"})," 属性。请使用存储的值，例如 ",(0,r.jsx)(i.code,{children:"dehumidifier"}),"。例如，您可以",(0,r.jsx)(i.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类别查找实体"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"可用设备类别列表",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类别列表",children:"#"}),"可用设备类别列表"]}),`
`,(0,r.jsx)(i.p,{children:"如果没有设备类别，Home Assistant 会将该设备视为加湿器。"}),`
`,(0,r.jsx)(i.p,{children:"每一项都显示了您在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"加湿器"}),"（",(0,r.jsx)(i.code,{children:"humidifier"}),"）：向周围空气中增加湿度。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"除湿器"}),"（",(0,r.jsx)(i.code,{children:"dehumidifier"}),"）：从周围空气中移除湿度。"]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"触发器列表",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,r.jsxs)(i.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,r.jsxs)(i.h2,{id:"条件列表",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,r.jsxs)(i.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"动作列表",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(i.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...d.R(),...e.components};return i?(0,r.jsx)(i,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhumidifier.md"]={toc:[{id:"加湿器状态",text:"加湿器状态",depth:2},{id:"设备类别",text:"设备类别",depth:2},{id:"自动化和模板中的设备类别",text:"自动化和模板中的设备类别",depth:3},{id:"可用设备类别列表",text:"可用设备类别列表",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Humidifier",headingTitle:"Humidifier",frontmatter:{title:"Humidifier",ha_release:.112,ha_domain:"humidifier",related:[{docs:"/docs/configuration/customizing-entities/"},{title:"自定义设备"},{docs:"/dashboards/"},{title:"仪表盘"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core","@Shulyaka"],description:"在 Home Assistant 中设置湿度控制设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置湿度控制设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:t})}}]);