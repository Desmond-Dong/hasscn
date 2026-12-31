"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bwv"],{TUa(e,r,s){s.N(r);var n=s.r("X1"),i=s.r("l"),t=s.r("A");function a(e){let r={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"starline",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#starline",children:"#"}),"StarLine"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"StarLine"})," 集成 集成（integration）可让您从 ",(0,n.jsx)(r.a,{href:"https://my.starline.ru/",rel:"noopener noreferrer",target:"_blank",children:"StarLine 门户"}),"获取您的 ",(0,n.jsx)(r.a,{href:"https://www.alarmstarline.com/",rel:"noopener noreferrer",target:"_blank",children:"StarLine"})," 安全系统的数据。您需要一个可用的 StarLine 账户。"]}),`
`,(0,n.jsx)(r.p,{children:"此集成提供以下平台："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"二进制传感器：手刹、引擎盖、后备箱、警报状态、车门锁定状态、免提、空挡、禁止移动状态、点火状态和自动启动状态。"}),`
`,(0,n.jsx)(r.li,{children:"设备追踪器：您汽车的位置。"}),`
`,(0,n.jsx)(r.li,{children:"锁：控制您汽车的车锁。"}),`
`,(0,n.jsx)(r.li,{children:"传感器：电池电量、SIM 卡余额、GSM 信号强度、GPS 卫星数量、燃油量、里程、OBD 错误、车内温度和发动机温度。"}),`
`,(0,n.jsx)(r.li,{children:"开关：启动/停止发动机、加热器（webasto）、附加通道和服务模式。"}),`
`,(0,n.jsx)(r.li,{children:"按钮：鸣笛、flex logic 和恐慌模式。"}),`
`,(0,n.jsxs)(r.li,{children:["动作：更新状态、设置更新频率。更多详情请见",(0,n.jsx)(r.a,{href:"#actions",children:"此处"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"前提条件",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(r.p,{children:["在 ",(0,n.jsx)(r.a,{href:"https://my.starline.ru/developer",rel:"noopener noreferrer",target:"_blank",children:"StarLine 开发者个人资料"}),"中创建一个新应用。"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(r.p,{children:`
此集成会向 StarLine 服务器发起 API 调用以获取数据。它只获取在 API 调用时刻有效的最新一组数值。这意味着该集成不会在 API 调用之间检索或存储数值、StarLine 事件或参数。
您每天最多可以进行 1000 次 API 调用，也就是说大约每 86 秒可以调用一次。
默认情况下，集成的状态每 3 分钟更新一次，OBD 信息每 3 小时更新一次，即每天 488 次调用。
不建议将更新间隔设置为小于 90 秒。`})}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 StarLine hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=starline",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=starline",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"StarLine"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"动作列表",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(r.h2,{id:"免责声明",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#免责声明",children:"#"}),"免责声明"]}),`
`,(0,n.jsx)(r.p,{children:"本软件与 ScPA StarLine Ltd. 无任何关联，也未获得其认可。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fstarline.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"免责声明",text:"免责声明",depth:2}],title:"StarLine",headingTitle:"StarLine",frontmatter:{title:"StarLine",ha_release:.103,ha_domain:"starline",ha_integration_type:"hub",ha_category:["Cars & EVs"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@anonym-tsk"],ha_platforms:["binary_sensor","button","device_tracker","lock","sensor","switch"],description:"如何将您的 StarLine 账户与 Home Assistant 对接的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将您的 StarLine 账户与 Home Assistant 对接的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:h})}}]);