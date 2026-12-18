"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["93n"],{Wp8(s,r,e){e.N(r);var i=e.r("X1"),d=e.r("l");function n(s){let r={a:"a",blockquote:"blockquote",br:"br",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"lg-thinq",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lg-thinq",children:"#"}),"LG ThinQ"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"LG ThinQ"})," 集成 允许您将 LG ThinQ 设备连接到 Home Assistant。此集成的功能包括："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"通过 LG ThinQ Connect API 将 LG 家电作为 Home Assistant 实体进行控制。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"前提条件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"此功能通过 LG ThinQ 云端工作。因此，需要互联网连接。"}),`
`,(0,i.jsxs)(r.li,{children:["用于使用 LG ThinQ Connect API 的",(0,i.jsx)(r.a,{href:"https://connect-pat.lgthinq.com",rel:"noopener noreferrer",target:"_blank",children:"个人访问令牌"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"个人访问令牌pat",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#个人访问令牌pat",children:"#"}),"个人访问令牌（PAT）"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["访问",(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.a,{href:"https://connect-pat.lgthinq.com",rel:"noopener noreferrer",target:"_blank",children:"个人访问令牌"})}),"页面（需要 LG ThinQ 账户）。"]}),`
`,(0,i.jsxs)(r.li,{children:["选择 ",(0,i.jsx)(r.strong,{children:"ADD NEW TOKEN"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:[`输入新的令牌名称，并选择以下授权范围：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"查看所有设备的权限"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"查看所有设备状态的权限"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"所有设备控制权限"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"所有设备事件订阅权限"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"所有设备推送通知权限"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"查询设备能耗的权限"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["选择 ",(0,i.jsx)(r.strong,{children:"CREATE TOKEN"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["完成所有步骤后，您将看到已生成一个 ",(0,i.jsx)(r.strong,{children:"PAT"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 LG ThinQ hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_thinq",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_thinq",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"LG ThinQ"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:[`输入使用 LG ThinQ Connect API 所需的信息：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["通过 PAT 签发流程获得的",(0,i.jsx)(r.strong,{children:"令牌值"}),"。（必填）"]}),`
`,(0,i.jsx)(r.li,{children:"条目名称。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(r.li,{children:"选择区域（国家）。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"支持的设备",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(r.h3,{id:"家电",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家电",children:"#"}),"家电"]}),`
`,(0,i.jsx)(r.p,{children:"支持以下 LG 家电："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"空调"}),`
`,(0,i.jsx)(r.li,{children:"空气净化器"}),`
`,(0,i.jsx)(r.li,{children:"空气净化器风扇"}),`
`,(0,i.jsx)(r.li,{children:"吊扇"}),`
`,(0,i.jsx)(r.li,{children:"灶具"}),`
`,(0,i.jsx)(r.li,{children:"除湿机"}),`
`,(0,i.jsx)(r.li,{children:"洗碗机"}),`
`,(0,i.jsx)(r.li,{children:"干衣机"}),`
`,(0,i.jsx)(r.li,{children:"家用酿酒设备"}),`
`,(0,i.jsx)(r.li,{children:"抽油烟机"}),`
`,(0,i.jsx)(r.li,{children:"加湿器"}),`
`,(0,i.jsx)(r.li,{children:"泡菜冰箱"}),`
`,(0,i.jsx)(r.li,{children:"微波炉"}),`
`,(0,i.jsx)(r.li,{children:"烤箱"}),`
`,(0,i.jsx)(r.li,{children:"植物培养机"}),`
`,(0,i.jsx)(r.li,{children:"冰箱"}),`
`,(0,i.jsx)(r.li,{children:"扫地机器人"}),`
`,(0,i.jsx)(r.li,{children:"手持吸尘器"}),`
`,(0,i.jsx)(r.li,{children:"衣物护理机（Styler）"}),`
`,(0,i.jsx)(r.li,{children:"系统锅炉"}),`
`,(0,i.jsx)(r.li,{children:"洗烘一体机（Washcombo Main）"}),`
`,(0,i.jsx)(r.li,{children:"迷你洗烘一体机（Washcombo Mini）"}),`
`,(0,i.jsx)(r.li,{children:"洗衣机"}),`
`,(0,i.jsx)(r.li,{children:"洗护塔（Washtower）"}),`
`,(0,i.jsx)(r.li,{children:"洗护塔干衣机"}),`
`,(0,i.jsx)(r.li,{children:"洗护塔洗衣机"}),`
`,(0,i.jsx)(r.li,{children:"热水器"}),`
`,(0,i.jsx)(r.li,{children:"净水器"}),`
`,(0,i.jsx)(r.li,{children:"酒柜"}),`
`,(0,i.jsx)(r.li,{children:"新风机"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"数据更新",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"状态：当设备状态发生变化时会发送事件。"}),`
`,(0,i.jsx)(r.li,{children:"状态（旧款旧型号）：由于无法实时聚合设备状态变化，每 5 分钟发送一次事件。"}),`
`,(0,i.jsx)(r.li,{children:"能耗：截至昨日的聚合用量数据每天早上更新。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"能耗",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能耗",children:"#"}),"能耗"]}),`
`,(0,i.jsx)(r.p,{children:"支持单个设备的历史能耗传感器"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"上月能耗（Wh）：上月的能源使用量。"}),`
`,(0,i.jsx)(r.li,{children:"本月能耗（Wh）：本月的能源使用量。"}),`
`,(0,i.jsx)(r.li,{children:"昨日能耗（Wh）：昨日的能源使用量。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"平台",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台",children:"#"}),"平台"]}),`
`,(0,i.jsx)(r.p,{children:"LG ThinQ 将设备表示为一组属性。这些属性会映射到 Home Assistant 中的实体。"}),`
`,(0,i.jsx)(r.p,{children:"LG ThinQ 集成提供的所有实体平台列表："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#button",children:"按钮"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#climate",children:"气候"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#event",children:"事件"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#fan",children:"风扇"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#humidifier",children:"加湿器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#number",children:"数字"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#select",children:"选择"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#sensor",children:"传感器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#switch",children:"开关"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#vacuum",children:"吸尘器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#water-heater",children:"热水器"})}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"二进制传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(r.p,{children:"只有两种可切换状态的只读属性表示为二进制传感器平台。"}),`













































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"灶具"}),(0,i.jsx)(r.td,{children:"远程启动"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"洗碗机"}),(0,i.jsxs)(r.td,{children:["提示音",(0,i.jsx)(r.br,{}),"清洁指示灯",(0,i.jsx)(r.br,{}),"门",(0,i.jsx)(r.br,{}),"机器清洁提醒",(0,i.jsx)(r.br,{}),"远程启动",(0,i.jsx)(r.br,{}),"需要补充漂洗剂"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"抽油烟机"}),(0,i.jsx)(r.td,{children:"电源"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"烤箱"}),(0,i.jsx)(r.td,{children:"远程启动"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"冰箱"}),(0,i.jsxs)(r.td,{children:["门",(0,i.jsx)(r.br,{}),"节能环保",(0,i.jsx)(r.br,{}),"省电模式",(0,i.jsx)(r.br,{}),"安息日模式"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"泡菜冰箱"}),(0,i.jsx)(r.td,{children:"新风过滤器"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:["干衣机",(0,i.jsx)(r.br,{}),"衣物护理机（Styler）",(0,i.jsx)(r.br,{}),"洗衣机",(0,i.jsx)(r.br,{}),"洗烘一体机（Washcombo Main）",(0,i.jsx)(r.br,{}),"迷你洗烘一体机（Washcombo Mini）",(0,i.jsx)(r.br,{}),"洗护塔（Washtower）",(0,i.jsx)(r.br,{}),"洗护塔干衣机",(0,i.jsx)(r.br,{}),"洗护塔洗衣机"]}),(0,i.jsx)(r.td,{children:"远程启动"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"热水器"}),(0,i.jsx)(r.td,{children:"电源"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"酒柜"}),(0,i.jsx)(r.td,{children:"安息日模式"})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"按钮",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(r.p,{children:"触发动作的可写属性（如启动或暂停程序）表示为按钮平台。"}),`




















`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"}),(0,i.jsx)(r.th,{children:"动作"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"洗碗机"}),(0,i.jsx)(r.td,{children:"运行"}),(0,i.jsx)(r.td,{children:"启动 / 暂停"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:["干衣机",(0,i.jsx)(r.br,{}),"衣物护理机（Styler）",(0,i.jsx)(r.br,{}),"洗衣机",(0,i.jsx)(r.br,{}),"洗烘一体机（Washcombo Main）",(0,i.jsx)(r.br,{}),"迷你洗烘一体机（Washcombo Mini）",(0,i.jsx)(r.br,{}),"洗护塔（Washtower）",(0,i.jsx)(r.br,{}),"洗护塔干衣机",(0,i.jsx)(r.br,{}),"洗护塔洗衣机"]}),(0,i.jsx)(r.td,{children:"运行"}),(0,i.jsx)(r.td,{children:"启动 / 暂停"})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"气候",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,i.jsx)(r.p,{children:"用于控制家电温度和风力的属性表示为气候平台。"}),`

















`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空调"}),(0,i.jsxs)(r.td,{children:["当前温度",(0,i.jsx)(r.br,{}),"风扇模式",(0,i.jsx)(r.br,{}),"摆风模式",(0,i.jsx)(r.br,{}),"水平摆风模式",(0,i.jsx)(r.br,{}),"HVAC 模式",(0,i.jsx)(r.br,{}),"预设模式",(0,i.jsx)(r.br,{}),"温度",(0,i.jsx)(r.br,{}),"制冷温度",(0,i.jsx)(r.br,{}),"制热温度",(0,i.jsx)(r.br,{}),"单位"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"系统锅炉"}),(0,i.jsxs)(r.td,{children:["当前温度",(0,i.jsx)(r.br,{}),"HVAC 模式",(0,i.jsx)(r.br,{}),"温度",(0,i.jsx)(r.br,{}),"制冷温度",(0,i.jsx)(r.br,{}),"制热温度",(0,i.jsx)(r.br,{}),"单位"]})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"事件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsxs)(r.p,{children:["从服务器推送的通知消息表示为事件平台。",(0,i.jsx)(r.strong,{children:"通知代码"}),"显示了完整的支持范围，您可以在",(0,i.jsx)(r.strong,{children:"设置"})," > ",(0,i.jsx)(r.strong,{children:"工具"}),"中查看您的设备支持的范围。"]}),`





















































































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"}),(0,i.jsx)(r.th,{children:"通知代码"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空调"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"water_is_full"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"lack_of_water, time_to_clean_filter, pollution_is_high, time_to_change_filter"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器风扇"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"time_to_change_filter"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"除湿机"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"water_is_full"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"洗碗机"}),(0,i.jsxs)(r.td,{children:["错误",(0,i.jsx)(r.br,{}),"通知"]}),(0,i.jsx)(r.td,{children:"cleaning_is_complete, error_during_cleaning, water_leak_has_occurred, rinse_is_not_enough, salt_refill_is_needed"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"加湿器"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"time_to_change_filter, lack_of_water"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"泡菜冰箱"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"door_is_open"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"微波炉"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"none"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"烤箱"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"preheating_is_complete, cooking_is_complete, time_to_clean, error_has_occurred"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"冰箱"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"time_to_change_filter, time_to_change_water_filter, frozen_is_complete, door_is_open"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"扫地机器人"}),(0,i.jsxs)(r.td,{children:["错误",(0,i.jsx)(r.br,{}),"通知"]}),(0,i.jsx)(r.td,{children:"-"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"手持吸尘器"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"charging_is_complete, time_to_clean_filter"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:["洗衣机",(0,i.jsx)(r.br,{}),"干衣机",(0,i.jsx)(r.br,{}),"洗烘一体机（Washcombo Main）",(0,i.jsx)(r.br,{}),"迷你洗烘一体机（Washcombo Mini）",(0,i.jsx)(r.br,{}),"洗护塔（Washtower）",(0,i.jsx)(r.br,{}),"洗护塔干衣机",(0,i.jsx)(r.br,{}),"洗护塔洗衣机"]}),(0,i.jsxs)(r.td,{children:["错误",(0,i.jsx)(r.br,{}),"通知"]}),(0,i.jsx)(r.td,{children:"washing_is_complete, error_during_washing, drying_is_complete, drying_failed"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"衣物护理机（Styler）"}),(0,i.jsxs)(r.td,{children:["错误",(0,i.jsx)(r.br,{}),"通知"]}),(0,i.jsx)(r.td,{children:"styling_is_complete, error_has_occurred"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"酒柜"}),(0,i.jsx)(r.td,{children:"通知"}),(0,i.jsx)(r.td,{children:"door_is_open"})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"风扇",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,i.jsx)(r.p,{children:"用于控制家电风力的属性表示为风扇平台。"}),`













`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsx)(r.tbody,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"吊扇"}),(0,i.jsxs)(r.td,{children:["电源",(0,i.jsx)(r.br,{}),"风速"]})]})})]}),`
`,(0,i.jsxs)(r.h3,{id:"加湿器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器",children:"#"}),"加湿器"]}),`
`,(0,i.jsx)(r.p,{children:"用于控制家电目标湿度的属性表示为加湿器平台。"}),`

















`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"除湿机"}),(0,i.jsxs)(r.td,{children:["电源",(0,i.jsx)(r.br,{}),"模式",(0,i.jsx)(r.br,{}),"目标湿度"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"加湿器"}),(0,i.jsxs)(r.td,{children:["电源",(0,i.jsx)(r.br,{}),"模式",(0,i.jsx)(r.br,{}),"目标湿度"]})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"数字",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,i.jsx)(r.p,{children:"具有数值的读写属性表示为数字平台。"}),`





















































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空调"}),(0,i.jsxs)(r.td,{children:["定时关闭",(0,i.jsx)(r.br,{}),"定时开启",(0,i.jsx)(r.br,{}),"睡眠定时器"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器风扇"}),(0,i.jsxs)(r.td,{children:["睡眠定时器",(0,i.jsx)(r.br,{}),"风温"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"抽油烟机"}),(0,i.jsxs)(r.td,{children:["风扇",(0,i.jsx)(r.br,{}),"灯光"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"加湿器"}),(0,i.jsxs)(r.td,{children:["睡眠定时器",(0,i.jsx)(r.br,{}),"目标湿度"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"微波炉"}),(0,i.jsxs)(r.td,{children:["风扇",(0,i.jsx)(r.br,{}),"灯光"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"烤箱"}),(0,i.jsx)(r.td,{children:"温度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"冰箱"}),(0,i.jsx)(r.td,{children:"温度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:["干衣机",(0,i.jsx)(r.br,{}),"衣物护理机（Styler）",(0,i.jsx)(r.br,{}),"洗衣机",(0,i.jsx)(r.br,{}),"洗烘一体机（Washcombo Main）",(0,i.jsx)(r.br,{}),"迷你洗烘一体机（Washcombo Mini）",(0,i.jsx)(r.br,{}),"洗护塔（Washtower）",(0,i.jsx)(r.br,{}),"洗护塔干衣机",(0,i.jsx)(r.br,{}),"洗护塔洗衣机"]}),(0,i.jsx)(r.td,{children:"延迟启动/结束"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"热水器"}),(0,i.jsx)(r.td,{children:"温度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"酒柜"}),(0,i.jsxs)(r.td,{children:["灯光",(0,i.jsx)(r.br,{}),"温度"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"新风机"}),(0,i.jsx)(r.td,{children:"睡眠定时器"})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"选择",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsx)(r.p,{children:"具有可选值列表的可写属性表示为选择平台。"}),`

























































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空调"}),(0,i.jsxs)(r.td,{children:["空气净化",(0,i.jsx)(r.br,{}),"空气质量传感器"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器"}),(0,i.jsxs)(r.td,{children:["运行模式",(0,i.jsx)(r.br,{}),"风速"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器风扇"}),(0,i.jsxs)(r.td,{children:["显示亮度",(0,i.jsx)(r.br,{}),"运行模式",(0,i.jsx)(r.br,{}),"旋转",(0,i.jsx)(r.br,{}),"风速"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"除湿机"}),(0,i.jsxs)(r.td,{children:["风速",(0,i.jsx)(r.br,{}),"运行"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"洗碗机"}),(0,i.jsx)(r.td,{children:"运行"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"加湿器"}),(0,i.jsxs)(r.td,{children:["显示亮度",(0,i.jsx)(r.br,{}),"干燥模式",(0,i.jsx)(r.br,{}),"运行模式",(0,i.jsx)(r.br,{}),"风速"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"烤箱"}),(0,i.jsxs)(r.td,{children:["烹饪模式",(0,i.jsx)(r.br,{}),"运行"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"冰箱"}),(0,i.jsx)(r.td,{children:"新风过滤器"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:["干衣机",(0,i.jsx)(r.br,{}),"衣物护理机（Styler）",(0,i.jsx)(r.br,{}),"洗衣机",(0,i.jsx)(r.br,{}),"洗烘一体机（Washcombo Main）",(0,i.jsx)(r.br,{}),"迷你洗烘一体机（Washcombo Mini）",(0,i.jsx)(r.br,{}),"洗护塔（Washtower）",(0,i.jsx)(r.br,{}),"洗护塔干衣机",(0,i.jsx)(r.br,{}),"洗护塔洗衣机"]}),(0,i.jsx)(r.td,{children:"运行"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"热水器"}),(0,i.jsx)(r.td,{children:"运行模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"酒柜"}),(0,i.jsxs)(r.td,{children:["灯光",(0,i.jsx)(r.br,{}),"运行模式"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"新风机"}),(0,i.jsxs)(r.td,{children:["风速",(0,i.jsx)(r.br,{}),"运行模式"]})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"开关",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(r.p,{children:"只有两种可切换状态的读写属性表示为开关平台。"}),`





















































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空调"}),(0,i.jsxs)(r.td,{children:["电源",(0,i.jsx)(r.br,{}),"照明",(0,i.jsx)(r.br,{}),"节能",(0,i.jsx)(r.br,{}),"空气净化"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器"}),(0,i.jsx)(r.td,{children:"电源"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器风扇"}),(0,i.jsxs)(r.td,{children:["加热",(0,i.jsx)(r.br,{}),"电源",(0,i.jsx)(r.br,{}),"UVnano"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"除湿机"}),(0,i.jsx)(r.td,{children:"电源"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"洗碗机"}),(0,i.jsx)(r.td,{children:"电源"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:["干衣机",(0,i.jsx)(r.br,{}),"衣物护理机（Styler）",(0,i.jsx)(r.br,{}),"洗衣机",(0,i.jsx)(r.br,{}),"洗烘一体机（Washcombo Main）",(0,i.jsx)(r.br,{}),"迷你洗烘一体机（Washcombo Mini）",(0,i.jsx)(r.br,{}),"洗护塔（Washtower）",(0,i.jsx)(r.br,{}),"洗护塔干衣机",(0,i.jsx)(r.br,{}),"洗护塔洗衣机"]}),(0,i.jsx)(r.td,{children:"电源"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"加湿器"}),(0,i.jsxs)(r.td,{children:["自动模式",(0,i.jsx)(r.br,{}),"加热",(0,i.jsx)(r.br,{}),"氛围灯",(0,i.jsx)(r.br,{}),"电源",(0,i.jsx)(r.br,{}),"睡眠模式"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"冰箱"}),(0,i.jsxs)(r.td,{children:["急速模式",(0,i.jsx)(r.br,{}),"急速冷却",(0,i.jsx)(r.br,{}),"速冻"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"系统锅炉"}),(0,i.jsxs)(r.td,{children:["电源",(0,i.jsx)(r.br,{}),"热水"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"酒柜"}),(0,i.jsx)(r.td,{children:"通风"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"新风机"}),(0,i.jsx)(r.td,{children:"电源"})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"吸尘器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#吸尘器",children:"#"}),"吸尘器"]}),`
`,(0,i.jsx)(r.p,{children:"用于控制家电清洁操作的属性表示为吸尘器平台。"}),`













`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsx)(r.tbody,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"扫地机器人"}),(0,i.jsxs)(r.td,{children:["电池",(0,i.jsx)(r.br,{}),"当前状态",(0,i.jsx)(r.br,{}),"运行"]})]})})]}),`
`,(0,i.jsxs)(r.h3,{id:"热水器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器",children:"#"}),"热水器"]}),`
`,(0,i.jsx)(r.p,{children:"用于控制运行模式和温度的属性表示为 water_heater 平台。"}),`













`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsx)(r.tbody,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"热水器"}),(0,i.jsxs)(r.td,{children:["模式",(0,i.jsx)(r.br,{}),"当前温度",(0,i.jsx)(r.br,{}),"温度"]})]})})]}),`
`,(0,i.jsxs)(r.h3,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(r.p,{children:"具有状态的只读属性表示为传感器平台。"}),`





















































































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"设备"}),(0,i.jsx)(r.th,{children:"属性"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空调"}),(0,i.jsxs)(r.td,{children:["滤网剩余寿命",(0,i.jsx)(r.br,{}),"湿度",(0,i.jsx)(r.br,{}),"异味",(0,i.jsx)(r.br,{}),"综合空气质量",(0,i.jsx)(r.br,{}),"PM1",(0,i.jsx)(r.br,{}),"PM10",(0,i.jsx)(r.br,{}),"PM2.5",(0,i.jsx)(r.br,{}),"定时关闭",(0,i.jsx)(r.br,{}),"定时开启",(0,i.jsx)(r.br,{}),"睡眠定时器"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器"}),(0,i.jsxs)(r.td,{children:["湿度",(0,i.jsx)(r.br,{}),"异味",(0,i.jsx)(r.br,{}),"运行模式",(0,i.jsx)(r.br,{}),"综合空气质量",(0,i.jsx)(r.br,{}),"个人模式",(0,i.jsx)(r.br,{}),"PM1",(0,i.jsx)(r.br,{}),"PM10",(0,i.jsx)(r.br,{}),"PM2.5",(0,i.jsx)(r.br,{}),"滤网剩余寿命",(0,i.jsx)(r.br,{}),"定时关闭",(0,i.jsx)(r.br,{}),"定时开启"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"空气净化器风扇"}),(0,i.jsxs)(r.td,{children:["湿度",(0,i.jsx)(r.br,{}),"异味",(0,i.jsx)(r.br,{}),"综合空气质量",(0,i.jsx)(r.br,{}),"PM1",(0,i.jsx)(r.br,{}),"PM10",(0,i.jsx)(r.br,{}),"PM2.5",(0,i.jsx)(r.br,{}),"睡眠定时器",(0,i.jsx)(r.br,{}),"温度",(0,i.jsx)(r.br,{}),"定时关闭",(0,i.jsx)(r.br,{}),"定时开启"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"灶具"}),(0,i.jsxs)(r.td,{children:["当前状态",(0,i.jsx)(r.br,{}),"功率档位",(0,i.jsx)(r.br,{}),"剩余时间"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"除湿机"}),(0,i.jsxs)(r.td,{children:["湿度",(0,i.jsx)(r.br,{}),"运行模式"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"洗碗机"}),(0,i.jsxs)(r.td,{children:["当前程序",(0,i.jsx)(r.br,{}),"当前状态",(0,i.jsx)(r.br,{}),"漂洗剂存量",(0,i.jsx)(r.br,{}),"软水档位",(0,i.jsx)(r.br,{}),"延迟启动",(0,i.jsx)(r.br,{}),"剩余时间",(0,i.jsx)(r.br,{}),"总时间"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"家用酿酒设备"}),(0,i.jsxs)(r.td,{children:["酿造时长",(0,i.jsx)(r.br,{}),"酿造周期",(0,i.jsx)(r.br,{}),"当前状态",(0,i.jsx)(r.br,{}),"第一种风味",(0,i.jsx)(r.br,{}),"第二种风味",(0,i.jsx)(r.br,{}),"自酿配方",(0,i.jsx)(r.br,{}),"第一种啤酒花",(0,i.jsx)(r.br,{}),"第二种啤酒花",(0,i.jsx)(r.br,{}),"配方进度",(0,i.jsx)(r.br,{}),"麦芽汁",(0,i.jsx)(r.br,{}),"酵母"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"加湿器"}),(0,i.jsxs)(r.td,{children:["湿度",(0,i.jsx)(r.br,{}),"综合空气质量",(0,i.jsx)(r.br,{}),"PM1",(0,i.jsx)(r.br,{}),"PM10",(0,i.jsx)(r.br,{}),"PM2.5",(0,i.jsx)(r.br,{}),"定时关闭",(0,i.jsx)(r.br,{}),"定时开启",(0,i.jsx)(r.br,{}),"睡眠定时器",(0,i.jsx)(r.br,{}),"温度"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"泡菜冰箱"}),(0,i.jsxs)(r.td,{children:["新风过滤器",(0,i.jsx)(r.br,{}),"温度"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"微波炉"}),(0,i.jsx)(r.td,{children:"当前状态"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"烤箱"}),(0,i.jsxs)(r.td,{children:["当前状态",(0,i.jsx)(r.br,{}),"温度"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"植物培养机"}),(0,i.jsxs)(r.td,{children:["当前状态",(0,i.jsx)(r.br,{}),"日间生长温度",(0,i.jsx)(r.br,{}),"照明时长",(0,i.jsx)(r.br,{}),"照明强度",(0,i.jsx)(r.br,{}),"开灯时间",(0,i.jsx)(r.br,{}),"模式",(0,i.jsx)(r.br,{}),"夜间生长温度",(0,i.jsx)(r.br,{}),"温度",(0,i.jsx)(r.br,{}),"风速"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"冰箱"}),(0,i.jsxs)(r.td,{children:["新风过滤器",(0,i.jsx)(r.br,{}),"已使用的滤水器"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"扫地机器人"}),(0,i.jsxs)(r.td,{children:["当前状态",(0,i.jsx)(r.br,{}),"运行模式",(0,i.jsx)(r.br,{}),"运行时间"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"手持吸尘器"}),(0,i.jsxs)(r.td,{children:["电池",(0,i.jsx)(r.br,{}),"当前状态",(0,i.jsx)(r.br,{}),"运行模式"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"系统锅炉"}),(0,i.jsxs)(r.td,{children:["室内温度",(0,i.jsx)(r.br,{}),"进水温度",(0,i.jsx)(r.br,{}),"出水温度"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"净水器"}),(0,i.jsxs)(r.td,{children:["高温杀菌",(0,i.jsx)(r.br,{}),"类型",(0,i.jsx)(r.br,{}),"UVnano"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:["干衣机",(0,i.jsx)(r.br,{}),"衣物护理机（Styler）",(0,i.jsx)(r.br,{}),"洗衣机",(0,i.jsx)(r.br,{}),"洗烘一体机（Washcombo Main）",(0,i.jsx)(r.br,{}),"迷你洗烘一体机（Washcombo Mini）",(0,i.jsx)(r.br,{}),"洗护塔（Washtower）",(0,i.jsx)(r.br,{}),"洗护塔干衣机",(0,i.jsx)(r.br,{}),"洗护塔洗衣机"]}),(0,i.jsxs)(r.td,{children:["当前状态",(0,i.jsx)(r.br,{}),"延迟启动/结束",(0,i.jsx)(r.br,{}),"剩余时间",(0,i.jsx)(r.br,{}),"总时间",(0,i.jsx)(r.br,{}),"程序"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"新风机"}),(0,i.jsxs)(r.td,{children:["二氧化碳",(0,i.jsx)(r.br,{}),"PM1",(0,i.jsx)(r.br,{}),"PM10",(0,i.jsx)(r.br,{}),"PM2.5",(0,i.jsx)(r.br,{}),"睡眠定时器",(0,i.jsx)(r.br,{}),"温度",(0,i.jsx)(r.br,{}),"定时关闭",(0,i.jsx)(r.br,{}),"定时开启"]})]})]})]}),`
`,(0,i.jsxs)(r.h2,{id:"自动化示例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,i.jsxs)(r.h3,{id:"通知错误事件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知错误事件",children:"#"}),"通知、错误事件"]}),`
`,(0,i.jsxs)(r.blockquote,{children:[`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["指南：",(0,i.jsx)(r.a,{href:"/home-assistant/integrations/event/index.html#automating-on-a-button-press",children:"基于事件进行自动化"})]}),`
`,(0,i.jsx)(r.li,{children:"重要：指南中的第 3、4 步"}),`
`,(0,i.jsx)(r.li,{children:"您可以在第 4 步中选择要作为触发器的状态变化"}),`
`]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(r.code,{children:[(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lack of water example"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Toggle switch when air purifier's lack_of_water"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:"event.purifier_notification"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.purifier_notification"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    attribute"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event_type"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lack_of_water"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" toggle"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    device_id"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" xxxxxxxx"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" xxxxxxxx"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    domain"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch"})]})]})})}),`
`,(0,i.jsxs)(r.h2,{id:"故障排除",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(r.h3,{id:"设置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,i.jsxs)(r.h4,{id:"已中止令牌无效",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已中止令牌无效",children:"#"}),"已中止：令牌无效"]}),`
`,(0,i.jsxs)(r.p,{children:["当个人访问令牌（PAT）无效或输入错误时，会出现此错误。请访问",(0,i.jsx)(r.a,{href:"https://connect-pat.lgthinq.com",rel:"noopener noreferrer",target:"_blank",children:"个人访问令牌页面"}),"检查您的令牌是否有效。"]}),`
`,(0,i.jsxs)(r.h4,{id:"已中止不支持该国家地区",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已中止不支持该国家地区",children:"#"}),"已中止：不支持该国家/地区"]}),`
`,(0,i.jsxs)(r.p,{children:["请在",(0,i.jsx)(r.strong,{children:"选择区域 / 国家"}),"部分检查您的 PAT 的有效国家/地区。"]}),`
`,(0,i.jsxs)(r.h4,{id:"错误api-调用次数已超出限制",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#错误api-调用次数已超出限制",children:"#"}),"错误：API 调用次数已超出限制"]}),`
`,(0,i.jsx)(r.p,{children:`当使用 PAT 进行的 API 调用次数异常增多时，会出现此错误。
一段时间后，LG ThinQ 集成将恢复正常工作。`}),`
`,(0,i.jsxs)(r.h2,{id:"调试--问题报告",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试--问题报告",children:"#"}),"调试 / 问题报告"]}),`
`,(0,i.jsx)(r.p,{children:"LG ThinQ 集成可以通过启用日志配置来显示更多信息。"}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#enabling-debug-logging",children:"启用调试日志"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["如果将",(0,i.jsx)(r.strong,{children:"启用"}),"更改为",(0,i.jsx)(r.strong,{children:"禁用"}),"，日志将保存到下载文件夹中。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`报告问题时：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"提供设备配置的截图（包括设备名称、类型和实体）。"}),`
`,(0,i.jsx)(r.li,{children:"附上调试日志。"}),`
`,(0,i.jsx)(r.li,{children:"描述预期行为以及无法正常工作的部分。"}),`
`]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...d.R(),...s.components};return r?(0,i.jsx)(r,{...s,children:(0,i.jsx)(n,{...s})}):n(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flg_thinq.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"个人访问令牌pat",text:"个人访问令牌（PAT）",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"家电",text:"家电",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"能耗",text:"能耗",depth:2},{id:"平台",text:"平台",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"气候",text:"气候",depth:3},{id:"事件",text:"事件",depth:3},{id:"风扇",text:"风扇",depth:3},{id:"加湿器",text:"加湿器",depth:3},{id:"数字",text:"数字",depth:3},{id:"选择",text:"选择",depth:3},{id:"开关",text:"开关",depth:3},{id:"吸尘器",text:"吸尘器",depth:3},{id:"热水器",text:"热水器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"自动化示例",text:"自动化示例",depth:2},{id:"通知错误事件",text:"通知、错误事件",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"设置",text:"设置",depth:3},{id:"已中止令牌无效",text:"已中止：令牌无效",depth:4},{id:"已中止不支持该国家地区",text:"已中止：不支持该国家/地区",depth:4},{id:"错误api-调用次数已超出限制",text:"错误：API 调用次数已超出限制",depth:4},{id:"调试--问题报告",text:"调试 / 问题报告",depth:2}],title:"LG ThinQ",headingTitle:"LG ThinQ",frontmatter:{title:"LG ThinQ",ha_release:2024.11,ha_domain:"lg_thinq",ha_integration_type:"hub",ha_category:["Appliances & cleaning","Climate"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@LG-ThinQ-Integration"],ha_platforms:["binary_sensor","climate","diagnostics","event","fan","humidifier","number","select","sensor","switch","vacuum","water_heater"],description:"LG ThinQ 集成的设置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"LG ThinQ 集成的设置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(r,{},{default:h})}}]);