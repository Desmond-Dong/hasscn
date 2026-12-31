"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wg"],{gG(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function h(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"light",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#light",children:"#"}),"Light"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Light"})," 集成允许您跟踪和控制各种灯泡。请阅读您的特定灯硬件对应的集成文档，了解如何启用它。"]}),`
`,(0,n.jsxs)(l.P,{type:"note",title:"Note",children:[(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.strong,{children:"构建块集成"})]}),(0,n.jsx)(s.p,{children:"此 light 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 light 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 light 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(s.h2,{id:"灯实体的状态和属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯实体的状态和属性",children:"#"}),"灯实体的状态和属性"]}),`
`,(0,n.jsxs)(s.p,{children:["灯 实体可以具有以下 状态：",(0,n.jsx)(s.code,{children:"on"})," 或 ",(0,n.jsx)(s.code,{children:"off"}),"。可用属性列表取决于 设备。请参阅您的灯对应的集成文档。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
  `,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/light/state_light.png",alt:"Screenshot of the States tab showing a light with the state on and its attributes, such as brightness and color"}),`
  一个状态为 `,(0,n.jsx)(s.code,{children:"on"}),` 的灯及其属性。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"默认开启值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认开启值",children:"#"}),"默认开启值"]}),`
`,(0,n.jsxs)(s.p,{children:["要设置灯开启时的默认颜色、亮度和过渡值，请创建一个自定义的 ",(0,n.jsx)(s.code,{children:"light_profiles.csv"}),"，通常位于您找到 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 的默认配置文件夹中。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"light_profiles.csv"})," 必须包含表头。表头的格式为："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"id,x,y,brightness,transition"})})})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"id"}),"：配置文件的名称，用于在动作调用中引用它。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"x"}),"：CIE 1931 色彩空间（xy 颜色）的 X 坐标。它是一个通常介于 0 和 1 之间的浮点数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"y"}),"：CIE 1931 色彩空间的 Y 坐标。它是一个通常介于 0 和 1 之间的浮点数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"brightness"}),"：要应用的亮度级别。它是一个介于 0 和 255 之间的字节值，而不是百分比。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"transition"}),"：一个可选的正整数，指定灯过渡到新状态的过渡时间（以秒为单位）。此列可以从文件中省略。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["应为每个灯的实体标识符添加 ",(0,n.jsx)(s.code,{children:".default"})," 后缀以定义默认值。例如，对于 ",(0,n.jsx)(s.code,{children:"light.ceiling_2"}),"，",(0,n.jsx)(s.code,{children:"profile"})," 字段为 ",(0,n.jsx)(s.code,{children:"light.ceiling_2.default"}),"。要为所有灯定义默认值，可以使用标识符 ",(0,n.jsx)(s.code,{children:"group.all_lights.default"}),"。单个设置始终优先于 ",(0,n.jsx)(s.code,{children:"all_lights"})," 的默认设置。"]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
如果灯实体处于 `,(0,n.jsx)(s.code,{children:"on"})," 状态，则只有在动作数据属性 ",(0,n.jsx)(s.code,{children:"profile"})," 中调用默认配置文件时，才会应用其亮度，就像其他任何命名配置文件一样。除非在动作数据中另有指定，否则过渡属性将应用于所有 ",(0,n.jsx)(s.code,{children:"light.turn_on"}),"、",(0,n.jsx)(s.code,{children:"light.toggle"})," 和 ",(0,n.jsx)(s.code,{children:"light.turn_off"})," 动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"light_profilescsv-文件示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#light_profilescsv-文件示例",children:"#"}),(0,n.jsx)(s.code,{children:"light_profiles.csv"})," 文件示例"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"id,x,y,brightness,transition"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"relax,0.5119,0.4147,144,2"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"concentrate,0.2921,0.2606,240,1"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"reading,0.4448,0.4066,200"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"light.living_room_lamp.default,0.4576,0.4101,180"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"light.bedroom_lamp.default,0.5014,0.4152,60,3"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"group.all_lights.default,0.4448,0.4066,254,2"})})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"触发器列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(s.h2,{id:"条件列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flight.md"]={toc:[{id:"灯实体的状态和属性",text:"灯实体的状态和属性",depth:2},{id:"默认开启值",text:"默认开启值",depth:2},{id:"light_profilescsv-文件示例",text:"`light_profiles.csv` 文件示例",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Light",headingTitle:"Light",frontmatter:{title:"Light",ha_release:"pre 0.7",ha_domain:"light",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"关于如何在 Home Assistant 中设置灯的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中设置灯的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);