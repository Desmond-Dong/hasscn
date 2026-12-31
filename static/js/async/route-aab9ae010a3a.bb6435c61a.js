"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mfje"],{aNT(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"husqvarna-automower",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#husqvarna-automower",children:"#"}),"Husqvarna Automower"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Husqvarna Automower"})," 集成 通过 Husqvarna 的云 API 提供 Husqvarna Automower 割草机器人的连接。仅支持带有 ",(0,n.jsx)(s.em,{children:"Automower® Connect"})," 或 ",(0,n.jsx)(s.em,{children:"Automower® Connect Module"})," 的割草机器人。"]}),`
`,(0,n.jsxs)(s.p,{children:["要使用此集成，您必须使用您的 Husqvarna 账户正确配置 OAuth2 凭据。有关该流程的总体概述，请参阅",(0,n.jsx)(s.a,{href:"https://developer.husqvarnagroup.cloud/docs/get-started",rel:"noopener noreferrer",target:"_blank",children:"此指南"}),`。
需要使用您在 `,(0,n.jsx)(s.em,{children:"Automower® Connect"})," 手机应用中使用的 Husqvarna 账户用户名/密码。大多数用户可能在割草机器人初始设置时已经创建了 Husqvarna 账户。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://developer.husqvarnagroup.cloud",rel:"noopener noreferrer",target:"_blank",children:"Husqvarna Developer Portal"})," 并使用您的 Husqvarna 账户登录。出现提示时，授权 ",(0,n.jsx)(s.em,{children:"Developer Portal"})," 访问您的 Husqvarna 账户。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:['登录后，您将自动重定向到"My applications"。（否则请前往：',(0,n.jsx)(s.a,{href:"https://developer.husqvarnagroup.cloud/applications",rel:"noopener noreferrer",target:"_blank",children:"Applications"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"创建一个新应用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:'名称（Name）为必填项，可以是任意内容，例如"My Home Assistant"'}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"描述（Description）为可选项"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["重定向 URL：",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"}),`
请确保复制粘贴时 URL 末尾没有附加多余的空格。`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/husqvarna_automower/create_new_application.png",alt:"Create new Application"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["点击 ",(0,n.jsx)(s.strong,{children:"CREATE"}),"。系统将生成并显示 ",(0,n.jsx)(s.em,{children:"Application Key"})," 和 ",(0,n.jsx)(s.em,{children:"Application Secret"}),"。请像保护用户名和密码一样保护这些信息。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["点击 ",(0,n.jsx)(s.strong,{children:"CONNECT NEW API"})," 并连接 ",(0,n.jsx)(s.strong,{children:"Authentication API"}),`。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/husqvarna_automower/connect_authentication_api.png",alt:"Authentication API*"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["再次点击 ",(0,n.jsx)(s.strong,{children:"CONNECT NEW API"})," 并连接 ",(0,n.jsx)(s.strong,{children:"Automower Connect API"}),`。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/husqvarna_automower/connect_automower_api.png",alt:"Automower Connect API"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在浏览器中保持此标签页打开，并继续进行 Home Assistant 配置。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/husqvarna_automower/application_overview.png",alt:"Application Overview"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Husqvarna Automower hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=husqvarna_automower",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=husqvarna_automower",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Husqvarna Automower"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"我已手动禁用 My Home Assistant"}),`
`,(0,n.jsxs)(s.p,{children:["如果您的安装中没有 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),`，
您可以改用 `,(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"})," 作为重定向 URI。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>"})," 必须与配置/身份验证过程中使用的地址相同。"]}),`
`,(0,n.jsxs)(s.p,{children:["内部示例：",(0,n.jsx)(s.code,{children:"http://192.168.0.2:8123/auth/external/callback"}),"、",(0,n.jsx)(s.code,{children:"http://homeassistant.local:8123/auth/external/callback"}),'。"']}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Name"})}),"：输入所提供凭据的名称。您可以选择自己喜欢的名称。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"OAuth Client ID"})}),"：输入您的 Husqvarna 开发者应用中的 Application key。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"OAuth Client Secret"})}),"：输入您的 Husqvarna 开发者应用中的 Application secret。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的凭据出现错误，可以在",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"页面上删除它们。"]}),`
`,(0,n.jsxs)(s.h2,{id:"实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsx)(s.p,{children:"启用 Husqvarna Automower 集成后，您应该会看到以下实体："}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器binary-sensor",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器binary-sensor",children:"#"}),"二进制传感器（Binary sensor）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将创建以下二进制传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`电池充电
`,(0,n.jsx)(s.em,{children:"割草机器人当前正在充电。当它因电量低而自主返回充电座时，以及充满电后离开充电座去割草时，它会报告此状态。"})]}),`
`,(0,n.jsxs)(s.li,{children:[`离开充电座
`,(0,n.jsx)(s.em,{children:"割草机器人当前正在离开充电站并前往起始点。"})]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"按钮button如果可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮button如果可用",children:"#"}),"按钮（Button）（如果可用）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将创建以下按钮："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Confirm Error"}),"（如果可用）：用于确认割草机器人的轻微错误。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Reset cutting blade usage time"}),"（如果可用）：重置切割刀片的使用时间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Sync clock"}),"：将割草机器人的时钟与 Home Assistant 中设置的时间同步。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"日历calendar",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历calendar",children:"#"}),"日历（Calendar）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将为所有割草机器人创建一个 日历 实体。该日历显示所有当前和即将到来的日程安排。"}),`
`,(0,n.jsxs)(s.h3,{id:"设备追踪器device-tracker如果可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器device-tracker如果可用",children:"#"}),"设备追踪器（Device tracker）（如果可用）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将创建一个设备追踪器实体，以显示割草机器人的位置。"}),`
`,(0,n.jsxs)(s.h3,{id:"事件event如果可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件event如果可用",children:"#"}),"事件（Event）（如果可用）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"以事件形式显示最近的错误。"}),`
`,(0,n.jsxs)(s.li,{children:["包含附加上下文信息：",(0,n.jsx)(s.code,{children:"severity"}),"、",(0,n.jsx)(s.code,{children:"latitude"}),"、",(0,n.jsx)(s.code,{children:"longitude"})," 和 ",(0,n.jsx)(s.code,{children:"date_time"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"示例属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例属性",children:"#"}),"示例属性"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"属性"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"event_type"})}),(0,n.jsxs)(s.td,{children:["错误代码（例如 ",(0,n.jsx)(s.code,{children:"tilt_error"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"severity"})}),(0,n.jsxs)(s.td,{children:["错误严重程度（例如 ",(0,n.jsx)(s.code,{children:"error"}),"、",(0,n.jsx)(s.code,{children:"warning"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"latitude"})}),(0,n.jsx)(s.td,{children:"发生错误的纬度"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"longitude"})}),(0,n.jsx)(s.td,{children:"发生错误的经度"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"date_time"})}),(0,n.jsx)(s.td,{children:"错误的时间戳"})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"当割草机器人被抬起或卡住时发送通知。"}),`
`,(0,n.jsx)(s.li,{children:"在地图上显示最近错误的位置"}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
只有当收到新消息时才会创建该实体。如果割草机器人尚未报告任何错误，该实体将不会显示。`})}),`
`,(0,n.jsxs)(s.h3,{id:"割草机lawn-mower",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#割草机lawn-mower",children:"#"}),"割草机（Lawn mower）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将创建一个割草机实体来控制割草机器人。此实体可以："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"恢复日程安排"}),`
`,(0,n.jsx)(s.li,{children:"暂停割草"}),`
`,(0,n.jsx)(s.li,{children:"停放至下一个日程安排"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"数字number如果可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number如果可用",children:"#"}),"数字（Number）（如果可用）"]}),`
`,(0,n.jsxs)(s.h4,{id:"切割高度",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#切割高度",children:"#"}),"切割高度"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成将创建一个数字实体，用于更改割草机器人的切割高度。此实体",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),`。您必须手动启用它。API 无法检测割草机器人是否具备远程更改切割高度的能力。在启用此功能之前，请参阅割草机器人的文档。根据割草机器人的不同，您可能只能将该实体作为传感器被动使用，而不能主动使用它来更改切割高度。
可能的取值范围为 1（草保持较短）到 9（草保持较高）。`]}),`
`,(0,n.jsxs)(s.h4,{id:"工作区域的切割高度",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工作区域的切割高度",children:"#"}),"工作区域的切割高度"]}),`
`,(0,n.jsx)(s.p,{children:"如果您的割草机器人支持工作区域，该集成将创建一个数字实体，用于更改割草机器人每个工作区域的切割高度。切割高度的可能取值为默认切割高度的 0%（草保持较短）到 100%（草保持较高）。注意：目前尚无法通过 Home Assistant 更改默认切割高度。"}),`
`,(0,n.jsxs)(s.h3,{id:"选择select如果可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select如果可用",children:"#"}),"选择（Select）（如果可用）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将创建一个选择实体，用于选择割草机器人的前照灯模式。"}),`
`,(0,n.jsxs)(s.h3,{id:"传感器sensor",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将创建以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"电池电量"}),`
`,(0,n.jsx)(s.li,{children:"切割刀片使用时间（如果可用）"}),`
`,(0,n.jsxs)(s.li,{children:["错误。例如：",(0,n.jsx)(s.em,{children:"割草机器人倾斜"}),"、",(0,n.jsx)(s.em,{children:"超出地理围栏"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"停机时间（如果可用）"}),`
`,(0,n.jsxs)(s.li,{children:["不活动原因（如果可用）。例如：",(0,n.jsx)(s.em,{children:"正在搜索卫星"}),"或",(0,n.jsx)(s.em,{children:"规划中"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"剩余充电时间"}),`
`,(0,n.jsxs)(s.li,{children:["受限原因。例如：",(0,n.jsx)(s.em,{children:"周计划"}),"、",(0,n.jsx)(s.em,{children:"霜冻"}),"或",(0,n.jsx)(s.em,{children:"每日限制"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"模式"}),`
`,(0,n.jsx)(s.li,{children:"下次启动"}),`
`,(0,n.jsx)(s.li,{children:"充电循环次数"}),`
`,(0,n.jsx)(s.li,{children:"碰撞次数"}),`
`,(0,n.jsx)(s.li,{children:"总充电时间"}),`
`,(0,n.jsx)(s.li,{children:"总切割时间"}),`
`,(0,n.jsx)(s.li,{children:"总行驶距离"}),`
`,(0,n.jsx)(s.li,{children:"总运行时间"}),`
`,(0,n.jsx)(s.li,{children:"总搜索时间"}),`
`,(0,n.jsx)(s.li,{children:"正常运行时间（如果可用）"}),`
`,(0,n.jsxs)(s.li,{children:["工作区域（如果可用）。例如：",(0,n.jsx)(s.em,{children:"My lawn"}),"、",(0,n.jsx)(s.em,{children:"Front lawn"}),"、",(0,n.jsx)(s.em,{children:"Back lawn"})]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"对于每个启用了系统化割草的工作区域，将创建以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"进度（百分比）"}),`
`,(0,n.jsx)(s.li,{children:"上次完成时间"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"开关switch",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,n.jsxs)(s.h4,{id:"avoid如果可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#avoid如果可用",children:"#"}),"Avoid（如果可用）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将为您的割草机器人定义的每个禁行区域创建一个开关。当开关打开时，割草机器人会避开相应区域。当开关关闭时，割草机器人会进入相应区域。"}),`
`,(0,n.jsxs)(s.h4,{id:"enable-schedule",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#enable-schedule",children:"#"}),"Enable schedule"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将创建一个开关，用于启用或禁用割草机器人的日程安排。如果开关打开，割草机器人将按照日程安排进行割草。如果开关关闭，割草机器人将返回充电座并停放，直至另行通知。"}),`
`,(0,n.jsxs)(s.h4,{id:"工作区域如果可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工作区域如果可用",children:"#"}),"工作区域（如果可用）"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将为您的割草机器人定义的每个工作区域创建一个开关。当开关打开时，割草机器人会在相应区域割草。当开关关闭时，割草机器人不会在相应区域割草。"}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["只能在 Automower Connect 应用中配置的日程安排期间使用 ",(0,n.jsx)(s.code,{children:"lawn_mower.start_mowing"})," 动作启动割草机器人。要在计划时间之外启动割草机器人，请使用 ",(0,n.jsx)(s.code,{children:"husqvarna_automower.override_schedule"})," 动作。在这两种情况下，电池都必须事先充满电。"]}),`
`,(0,n.jsx)(s.li,{children:"搭载 EPOS 技术的割草机器人不支持禁行区域处理。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"可以按照以下步骤移除此集成："}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhusqvarna_automower.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"实体",text:"实体",depth:2},{id:"二进制传感器binary-sensor",text:"二进制传感器（Binary sensor）",depth:3},{id:"按钮button如果可用",text:"按钮（Button）（如果可用）",depth:3},{id:"日历calendar",text:"日历（Calendar）",depth:3},{id:"设备追踪器device-tracker如果可用",text:"设备追踪器（Device tracker）（如果可用）",depth:3},{id:"事件event如果可用",text:"事件（Event）（如果可用）",depth:3},{id:"示例属性",text:"示例属性",depth:4},{id:"使用场景",text:"使用场景",depth:4},{id:"割草机lawn-mower",text:"割草机（Lawn mower）",depth:3},{id:"数字number如果可用",text:"数字（Number）（如果可用）",depth:3},{id:"切割高度",text:"切割高度",depth:4},{id:"工作区域的切割高度",text:"工作区域的切割高度",depth:4},{id:"选择select如果可用",text:"选择（Select）（如果可用）",depth:3},{id:"传感器sensor",text:"传感器（Sensor）",depth:3},{id:"开关switch",text:"开关（Switch）",depth:3},{id:"avoid如果可用",text:"Avoid（如果可用）",depth:4},{id:"enable-schedule",text:"Enable schedule",depth:4},{id:"工作区域如果可用",text:"工作区域（如果可用）",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Husqvarna Automower",headingTitle:"Husqvarna Automower",frontmatter:{title:"Husqvarna Automower",ha_release:2024.3,ha_domain:"husqvarna_automower",ha_integration_type:"hub",ha_category:["Garden & plants"],ha_iot_class:"Cloud Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Thomas55555"],ha_platforms:["binary_sensor","button","calendar","device_tracker","diagnostics","event","lawn_mower","number","select","sensor","switch"],description:"将 Husqvarna Automower 割草机器人集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Husqvarna Automower 割草机器人集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);