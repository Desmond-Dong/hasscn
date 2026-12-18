"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hc7"],{o5z(s,d,e){e.N(d);var r=e.r("X1"),n=e.r("l");function t(s){let d={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(d.h1,{id:"nextcloud",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nextcloud",children:"#"}),"Nextcloud"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"Nextcloud"})," 集成 会将 ",(0,r.jsx)(d.a,{href:"https://nextcloud.com/",rel:"noopener noreferrer",target:"_blank",children:"Nextcloud"})," 的摘要信息拉取到 Home Assistant 中。"]}),`
`,(0,r.jsxs)(d.p,{children:["该集成为内置 Nextcloud ",(0,r.jsx)(d.a,{href:"https://github.com/nextcloud/serverinfo",rel:"noopener noreferrer",target:"_blank",children:"serverinfo 应用"}),"提供的大多数数据点提供传感器和二进制传感器。"]}),`
`,(0,r.jsxs)(d.p,{children:["要查看你的 Nextcloud 实例暴露了哪些数据点，请浏览以下网址：",(0,r.jsx)(d.code,{children:"https://<your_nextcloud_url>/ocs/v2.php/apps/serverinfo/api/v1/info?format=json&skipUpdate=false"}),"。"]}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.img,{src:"/home-assistant/images/screenshots/nextcloud-sample-sensor.png",alt:"Nextcloud 示例传感器"})}),`
`,(0,r.jsxs)(d.h2,{id:"前提条件",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(d.p,{children:"该集成有以下 Nextcloud Server 前提条件："}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:["用户必须属于 Nextcloud ",(0,r.jsx)(d.code,{children:"admin"})," 组（",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Nextcloud"})})," > ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Users"})}),"）"]}),`
`,(0,r.jsxs)(d.li,{children:["必须安装 Nextcloud 的 'Monitoring' 应用（",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Nextcloud"})})," > ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Apps"})})," > 🔍（搜索图标）> ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Monitoring"})})," > ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Enable"})}),"）"]}),`
`,(0,r.jsxs)(d.li,{children:["（推荐）应为 Home Assistant 生成一个 Nextcloud 应用密码（",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Nextcloud"})})," > ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Settings"})})," > ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Personal"})})," > ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Security"})})," > ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Devices & sessions"})})," > ",(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.em,{children:"Create new app password"})}),"）"]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"配置",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(d.p,{children:"要将 Nextcloud service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nextcloud",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(d.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(d.details,{children:[`
`,(0,r.jsx)(d.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(d.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsx)(d.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsxs)(d.p,{children:["转到 ",(0,r.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(d.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsxs)(d.p,{children:[`在右下角，选择
`,(0,r.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nextcloud",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(d.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsxs)(d.p,{children:["搜索 ",(0,r.jsx)(d.strong,{children:"Nextcloud"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsx)(d.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"传感器",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(d.p,{children:"对于每个条目，该集成将创建以下 传感器："}),`

































































































































































































































































































































































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"传感器"}),(0,r.jsx)(d.th,{children:"默认启用"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"最近 5 分钟活跃用户数"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"最近一天活跃用户数"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"最近一小时活跃用户数"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"文件数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"群组共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"链接共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"本地存储数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"邮件共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"其他存储数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"无密码链接共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"房间共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"收到的共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"发送的共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"存储数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"主目录存储数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"用户数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"用户共享数量"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"已安装的应用"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"头像已启用"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"最近 1 分钟 CPU 负载"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"最近 15 分钟 CPU 负载"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"最近 5 分钟 CPU 负载"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存 TTL"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存清除次数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存内存"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存内存大小"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存条目数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存命中数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存插入数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存未命中数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存槽位数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"缓存启动时间"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"数据库大小"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"数据库类型"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"数据库版本"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"调试已启用"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"文件锁定已启用"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"空闲内存"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"可用空间"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"空闲交换内存"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"内部缓冲区大小"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"内部空闲内存"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"内部字符串数量"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"内部已用内存"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"JIT 已激活"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"JIT 缓冲区空闲"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"JIT 缓冲区大小"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"JIT 已启用"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"JIT 类型"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"JIT 优化标志"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"JIT 优化级别"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 黑名单未命中率"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 黑名单未命中数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 已缓存键数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 已缓存脚本数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 当前浪费百分比"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 空闲内存"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 哈希重启次数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 命中率"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 命中数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 上次重启时间"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 手动重启次数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 最大缓存键数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 未命中数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 内存不足重启次数"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 启动时间"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 已用内存"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Opcache 浪费内存"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PHP 最大执行时间"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PHP 内存限制"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PHP 上传文件大小上限"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PHP 版本"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"预览已启用"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"SMA 可用内存"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"SMA 段数量"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"SMA 段大小"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"系统分布式 memcache"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"系统本地 memcache"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"系统锁定 memcache"}),(0,r.jsx)(d.td,{children:"❌"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"系统主题"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"系统版本"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"总内存"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"总交换内存"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"可用更新"}),(0,r.jsx)(d.td,{children:"✅"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Web 服务器"}),(0,r.jsx)(d.td,{children:"✅"})]})]})]}),`
`,(0,r.jsxs)(d.h2,{id:"更新实体",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新实体",children:"#"}),"更新实体"]}),`
`,(0,r.jsx)(d.p,{children:"将为每个条目创建一个 更新 实体。"})]})}function i(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...n.R(),...s.components};return d?(0,r.jsx)(d,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnextcloud.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"更新实体",text:"更新实体",depth:2}],title:"Nextcloud",headingTitle:"Nextcloud",frontmatter:{title:"Nextcloud",ha_release:.108,ha_domain:"nextcloud",ha_integration_type:"service",ha_category:["NAS & servers"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@mib1185"],ha_platforms:["binary_sensor","sensor","update"],description:"将 Nextcloud monitor api 数据集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Nextcloud monitor api 数据集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(d,{},{default:i})}}]);