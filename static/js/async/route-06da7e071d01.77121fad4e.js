"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cy"],{V0U(s,n,e){e.N(n);var t=e.r("X1"),i=e.r("l");function r(s){let n={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(n.h1,{id:"syncthing",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#syncthing",children:"#"}),"Syncthing"]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.a,{href:"https://syncthing.net/",rel:"noopener noreferrer",target:"_blank",children:"Syncthing"})," 是一款持续文件同步程序。它可以在两台或多台计算机之间实时同步文件，并安全地防止他人窥视。"]}),`
`,(0,t.jsx)(n.p,{children:"Syncthing 集成允许您在 Home Assistant 中监控已同步文件夹的状态，并根据这些信息设置自动化。"}),`
`,(0,t.jsxs)(n.h2,{id:"前提条件",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,t.jsxs)(n.p,{children:["要设置监控，您需要获取一个",(0,t.jsx)(n.strong,{children:"API 密钥"}),"。在浏览器中打开 Syncthing 网页界面（例如 ",(0,t.jsx)(n.code,{children:"http://127.0.0.1:8384"}),"），然后前往 ",(0,t.jsx)(n.strong,{children:"Actions"})," > ",(0,t.jsx)(n.strong,{children:"Settings"}),"。您可以在设置对话框的右侧找到该密钥。"]}),`
`,(0,t.jsxs)(n.h2,{id:"配置",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(n.p,{children:"要将 Syncthing service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=syncthing",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(n.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(n.details,{children:[`
`,(0,t.jsx)(n.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(n.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsx)(n.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsxs)(n.p,{children:["转到 ",(0,t.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(n.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsxs)(n.p,{children:[`在右下角，选择
`,(0,t.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=syncthing",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(n.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsxs)(n.p,{children:["搜索 ",(0,t.jsx)(n.strong,{children:"Syncthing"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsx)(n.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"集成实体",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成实体",children:"#"}),"集成实体"]}),`
`,(0,t.jsx)(n.p,{children:"Syncthing 集成会为每个正在同步的文件夹添加一个传感器："}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.img,{src:"/home-assistant/images/integrations/syncthing/sensors.png",alt:"Syncthing Sensors"})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.img,{src:"/home-assistant/images/integrations/syncthing/sensor.png",alt:"Syncthing Sensors"})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...i.R(),...s.components};return n?(0,t.jsx)(n,{...s,children:(0,t.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsyncthing.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"集成实体",text:"集成实体",depth:2}],title:"Syncthing",headingTitle:"Syncthing",frontmatter:{title:"Syncthing",ha_release:2021.6,ha_domain:"syncthing",ha_integration_type:"service",ha_category:["NAS & servers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@zhulik"],ha_platforms:["sensor"],description:"如何在 Home Assistant 中集成 Syncthing 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Syncthing 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(n,{},{default:a})}}]);