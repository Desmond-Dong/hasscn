"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ei"],{GaV(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),d=i.r("A");function t(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"valve",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#valve",children:"#"}),"Valve"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 中的",(0,n.jsx)(s.strong,{children:"阀门（Valve）"}),"实体提供了一个控制阀门的接口，例如水阀、燃气阀或气阀。"]}),`
`,(0,n.jsxs)(d.P,{type:"note",title:"Note",children:[(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.strong,{children:"构建块集成"})]}),(0,n.jsx)(s.p,{children:"此 valve 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 valve 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 valve 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(s.h2,{id:"阀门状态",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#阀门状态",children:"#"}),"阀门状态"]}),`
`,(0,n.jsx)(s.p,{children:"阀门实体可以具有以下状态。每一项都显示了你在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果你编写模板或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"打开"}),"（",(0,n.jsx)(s.code,{children:"open"}),"）：阀门已打开。报告位置的阀门在任何大于 0 的位置都视为打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"正在打开"}),"（",(0,n.jsx)(s.code,{children:"opening"}),"）：阀门正在打开的过程中。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"已关闭"}),"（",(0,n.jsx)(s.code,{children:"closed"}),"）：阀门已完全关闭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"正在关闭"}),"（",(0,n.jsx)(s.code,{children:"closing"}),"）：阀门正在关闭的过程中。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"不可用"}),"（",(0,n.jsx)(s.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"未知"}),"（",(0,n.jsx)(s.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"设备类别",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类别",children:"#"}),"设备类别"]}),`
`,(0,n.jsx)(s.p,{children:"设备类别告诉 Home Assistant 阀门中流经的是什么介质，例如水或燃气。Home Assistant 使用设备类别来选择图标。"}),`
`,(0,n.jsx)(s.p,{children:"提供阀门的集成会设置设备类别。"}),`
`,(0,n.jsxs)(s.h3,{id:"自动化和模板中的设备类别",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和模板中的设备类别",children:"#"}),"自动化和模板中的设备类别"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"自动化：设备类别不会改变阀门在自动化中的工作方式。"}),`
`,(0,n.jsxs)(s.li,{children:["模板：设备类别是实体的 ",(0,n.jsx)(s.code,{children:"device_class"})," 属性。请使用存储的值，例如 ",(0,n.jsx)(s.code,{children:"gas"}),"。例如，你可以",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类别查找实体"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"可用设备类别列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类别列表",children:"#"}),"可用设备类别列表"]}),`
`,(0,n.jsx)(s.p,{children:"没有设备类别的阀门是通用阀门，显示与水阀相同的图标。"}),`
`,(0,n.jsx)(s.p,{children:"每一项都显示了你在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["[mdi:valve-open] ",(0,n.jsx)(s.strong,{children:"水"}),"（",(0,n.jsx)(s.code,{children:"water"}),"）：控制系统中水流流经的阀门。"]}),`
`,(0,n.jsxs)(s.li,{children:["[mdi:meter-gas] ",(0,n.jsx)(s.strong,{children:"燃气"}),"（",(0,n.jsx)(s.code,{children:"gas"}),"）：控制系统中燃气流经的阀门。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"触发器列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(s.h2,{id:"条件列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvalve.md"]={toc:[{id:"阀门状态",text:"阀门状态",depth:2},{id:"设备类别",text:"设备类别",depth:2},{id:"自动化和模板中的设备类别",text:"自动化和模板中的设备类别",depth:3},{id:"可用设备类别列表",text:"可用设备类别列表",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Valve",headingTitle:"Valve",frontmatter:{title:"Valve",ha_release:2024.1,ha_domain:"valve",related:[{docs:"/docs/configuration/customizing-entities/"},{title:"自定义设备"},{docs:"/dashboards/"},{title:"仪表盘"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"将阀门集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将阀门集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);