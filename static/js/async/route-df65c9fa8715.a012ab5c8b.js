"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tb"],{kx(e,r,s){s.N(r);var i=s.r("X1"),t=s.r("l"),n=s.r("A");function d(e){let r={a:"a",br:"br",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"smartthings",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#smartthings",children:"#"}),"SmartThings"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.a,{href:"https://www.samsung.com/smartthings/",rel:"noopener noreferrer",target:"_blank",children:"SmartThings"})," 是一个用于连接 Samsung 或第三方设备的家庭自动化平台。"]}),`
`,(0,i.jsx)(n.P,{type:"important",title:"Important",children:(0,i.jsxs)(r.p,{children:[`
访问 SmartThings API 需要付费的 SmartThings API 套餐。如果没有有效的套餐，或者 API 使用配额已用尽，该集成将无法设置或与 SmartThings 通信。详情请参阅 `,(0,i.jsx)(r.a,{href:"https://community.smartthings.com/t/changes-to-the-smartthings-integration-for-home-assistant-what-s-happening-and-what-you-need-to-do/311942",rel:"noopener noreferrer",target:"_blank",children:"SmartThings 社区关于 Home Assistant 变更的公告"}),"。"]})}),`
`,(0,i.jsxs)(r.h2,{id:"前提条件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"您需要一个 Samsung 账户及账户凭据。"}),`
`,(0,i.jsx)(r.li,{children:"要连接设备，您需要在手机上安装 SmartThings 应用。"}),`
`,(0,i.jsxs)(r.li,{children:["您的 Samsung 账户上需有有效的 SmartThings API 套餐。您可以在 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/console/service-integrations/manage-plans",rel:"noopener noreferrer",target:"_blank",children:"SmartThings Developer Center"})," 中管理您的套餐。"]}),`
`,(0,i.jsxs)(r.li,{children:[`一个 SmartThings 个人访问令牌（Personal Access Token，PAT）。Home Assistant 仅在设置过程中使用此令牌，用于在您的账户上创建其自己的 SmartThings 应用。要创建令牌：
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://account.smartthings.com/tokens",rel:"noopener noreferrer",target:"_blank",children:"SmartThings 令牌页面"})," 并使用您的 Samsung 账户登录。"]}),`
`,(0,i.jsxs)(r.li,{children:["选择 ",(0,i.jsx)(r.strong,{children:"Generate new token"})," 并为其命名，例如 ",(0,i.jsx)(r.code,{children:"Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["在 ",(0,i.jsx)(r.strong,{children:"Authorized Scopes"})," 下，选择所有 ",(0,i.jsx)(r.strong,{children:"Applications"})," 范围。"]}),`
`,(0,i.jsxs)(r.li,{children:["选择 ",(0,i.jsx)(r.strong,{children:"Generate token"}),` 并复制该令牌。SmartThings 只会显示一次。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"个人访问令牌会在 24 小时后过期。请立即使用该令牌，如果设置时出现令牌无效的错误，请创建一个新令牌。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 SmartThings hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=smartthings",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=smartthings",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"SmartThings"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"Personal Access Token"})}),"：具有 ",(0,i.jsx)(r.strong,{children:"Applications"})," 范围的 SmartThings 个人访问令牌，按照",(0,i.jsx)(r.a,{href:"#prerequisites",children:"前提条件"}),"中的说明创建。Home Assistant 使用它在您的账户上创建一个名为 ",(0,i.jsx)(r.strong,{children:"Home Assistant"})," 的 SmartThings 应用，然后要求您登录 SmartThings 并选择要连接的位置。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"如果您之前为 SmartThings 设置过应用凭据，Home Assistant 将使用它，而不会要求提供个人访问令牌。"}),`
`,(0,i.jsxs)(r.h3,{id:"从-home-assistant-link-登录迁移",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-link-登录迁移",children:"#"}),"从 Home Assistant Link 登录迁移"]}),`
`,(0,i.jsx)(r.p,{children:"早期版本通过 Home Assistant Link 登录来设置 SmartThings。此选项不再适用于新的设置。现有条目在需要重新进行身份验证之前仍可继续使用。届时，Home Assistant 会要求提供个人访问令牌，并将该条目迁移到其自己的 SmartThings 应用。"}),`
`,(0,i.jsxs)(r.h3,{id:"重新进行身份验证",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新进行身份验证",children:"#"}),"重新进行身份验证"]}),`
`,(0,i.jsx)(r.p,{children:"如果 SmartThings 拒绝连接，Home Assistant 会要求您重新对该集成进行身份验证。"}),`
`,(0,i.jsx)(r.p,{children:"如果该集成已使用 Home Assistant 在您的 SmartThings 账户上创建的应用，您可以选择："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"使用现有应用重新连接"}),"：重新登录 SmartThings。无需新的个人访问令牌。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"创建新应用"}),"：输入新的个人访问令牌，Home Assistant 会创建一个替代应用。如果该应用已从您的 SmartThings 账户中删除，或者重新连接不起作用，请使用此选项。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"否则，Home Assistant 会立即要求提供新的个人访问令牌。例如，使用 Home Assistant Link 登录设置的条目，或者在您的 Home Assistant 实例的 URL 发生更改后，就会出现这种情况。"}),`
`,(0,i.jsx)(r.p,{children:"登录时，请选择与您最初设置时相同的位置。"}),`
`,(0,i.jsxs)(r.h2,{id:"支持的功能",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 将设备表示为一组",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference",rel:"noopener noreferrer",target:"_blank",children:"能力（capabilities）"}),"。SmartThings 集成将这些能力映射为 Home Assistant 中的实体。单个设备可能由一个或多个实体表示。"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#button",children:"按钮"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#climate",children:"温控"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#cover",children:"窗帘"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#event",children:"事件"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#fan",children:"风扇"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#light",children:"灯光"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#lock",children:"锁"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#media-player",children:"媒体播放器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#number",children:"数字"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#scene",children:"场景"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#select",children:"选择"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#sensor",children:"传感器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#switch",children:"开关"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#update",children:"更新"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#vacuum",children:"吸尘器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#valve",children:"阀门"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#water-heater",children:"热水器"})}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"二进制传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(r.p,{children:"在 Home Assistant 中，将为以下每个 SmartThings 能力创建一个二进制传感器实体："}),`



























































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.th,{children:"SmartThings 能力"})})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"accelerationSensor"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#contactSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"contactSensor"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.dryerWrinklePrevent"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.ovenCavityStatus"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.waterFilter"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#filterStatus",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"filterStatus"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#gasDetector",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"gasDetector"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#motionSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"motionSensor"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#presenceSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"presenceSensor"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#remoteControlStatus",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"remoteControlStatus"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.doorState"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.kidsLock"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.steamClosetKeepFreshMode"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#soundSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"soundSensor"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"switch"}),"（仅适用于洗衣机、烘干机、洗碗机、灶具、微波炉和衣物护理设备等电器类别）"]})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#tamperAlert",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"tamperAlert"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#waterSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"waterSensor"})})})})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"按钮",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 按钮平台提供以下按钮："}),`





















`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"按钮"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#ovenOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"ovenOperatingState"})})}),(0,i.jsx)(r.td,{children:"停止"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.waterFilter"})}),(0,i.jsx)(r.td,{children:"重置水过滤器"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.hoodFilter"})}),(0,i.jsx)(r.td,{children:"重置油烟机过滤器"})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"温控",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温控",children:"#"}),"温控"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 温控平台允许您控制具有空调、恒温器或热泵相关能力的设备。"}),`
`,(0,i.jsxs)(r.h4,{id:"空调",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调",children:"#"}),"空调"]}),`
`,(0,i.jsx)(r.p,{children:"要使 SmartThings 空调由温控实体表示，它必须具备以下所有必需能力。如果不具备所有能力，这些功能将在 Home Assistant 中以单独的传感器表示，而不是温控实体。"}),`









































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的温控功能"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"airConditionerMode"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"hvac mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerFanMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"airConditionerFanMode"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"fan mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switch"})}),"（必需）"]}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"turn on"}),"、",(0,i.jsx)(r.code,{children:"turn off"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"temperatureMeasurement"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"temperature"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatCoolingSetpoint"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"target temp"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.airConditionerOptionalMode"})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"preset mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#demandResponseLoadControl",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"demandResponseLoadControl"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"drlc_status_duration"}),"（状态属性）、",(0,i.jsx)(r.code,{children:"drlc_status_level"}),"（状态属性）、",(0,i.jsx)(r.code,{children:"drlc_status_override"}),"（状态属性）、",(0,i.jsx)(r.code,{children:"drlc_status_start"}),"（状态属性）"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#fanOscillationMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"fanOscillationMode"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"swing mode"})})]})]})]}),`
`,(0,i.jsxs)(r.h4,{id:"恒温器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恒温器",children:"#"}),"恒温器"]}),`
`,(0,i.jsx)(r.p,{children:"要使 SmartThings 恒温器由温控实体表示，它必须具备所有必需能力。如果不具备所有能力，这些功能将在 Home Assistant 中以单独的传感器表示，而不是温控实体。"}),`





































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的温控功能"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatMode"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"hvac mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatHeatingSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatHeatingSetpoint"})}),"（必需）"]}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"target temp"}),"、",(0,i.jsx)(r.code,{children:"target temp low"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"temperatureMeasurement"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"temperature"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatCoolingSetpoint"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"target temp"}),"、",(0,i.jsx)(r.code,{children:"target temp high"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatOperatingState"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"hvac action"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatFanMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatFanMode"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"fan mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#relativeHumidityMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"relativeHumidityMeasurement"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"humidity"}),"（状态属性）"]})]})]})]}),`
`,(0,i.jsxs)(r.h4,{id:"热泵区域",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热泵区域",children:"#"}),"热泵区域"]}),`
`,(0,i.jsxs)(r.p,{children:["要使 SmartThings 热泵区域由温控实体表示，它必须在 ",(0,i.jsx)(r.code,{children:"INDOOR"}),"、",(0,i.jsx)(r.code,{children:"INDOOR1"})," 或 ",(0,i.jsx)(r.code,{children:"INDOOR2"})," 组件上具备所有必需能力。"]}),`





























`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的温控功能"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"airConditionerMode"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"hvac mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switch"})}),"（必需）"]}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"turn on"}),"、",(0,i.jsx)(r.code,{children:"turn off"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"temperatureMeasurement"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"temperature"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatCoolingSetpoint"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"target temp"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"custom.thermostatSetpointControl"}),"（必需）"]}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"min temp"}),"、",(0,i.jsx)(r.code,{children:"max temp"})]})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"窗帘",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘",children:"#"}),"窗帘"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 遮盖（Cover）平台允许您控制具有开/关相关功能的设备。设备要被表示为遮盖实体（cover entity），必须具有 ",(0,i.jsx)(r.code,{children:"doorControl"})," 或 ",(0,i.jsx)(r.code,{children:"windowShade"})," 能力。否则，这些功能将作为单独的传感器呈现在 Home Assistant 中。"]}),`





























`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的遮盖功能"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#doorControl",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"doorControl"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"open"})," 和 ",(0,i.jsx)(r.code,{children:"close"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#windowShade",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"windowShade"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"open"})," 和 ",(0,i.jsx)(r.code,{children:"close"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switchLevel",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switchLevel"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"position"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference/#windowShadeLevel",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"windowShadeLevel"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"position"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#battery",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"battery"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"battery_level"}),"（状态属性）"]})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"事件event",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件event",children:"#"}),"事件（Event）"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 事件平台会为每个按钮创建实体。它会显示任何按钮按下操作，并允许您基于这些事件进行自动化。"}),`
`,(0,i.jsxs)(r.h3,{id:"风扇fan",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇fan",children:"#"}),"风扇（Fan）"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 风扇允许您控制具有风扇相关功能的设备。SmartThings 设备要被表示为风扇实体（fan entity），除了 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switch"})})," 能力之外，还必须具有以下一项或多项能力。具有 ",(0,i.jsx)(r.code,{children:"fanSpeed"})," 或 ",(0,i.jsx)(r.code,{children:"airConditionerFanMode"})," 且同时具有 ",(0,i.jsx)(r.code,{children:"thermostatCoolingSetpoint"})," 的设备将被表示为气候（climate）实体。"]}),`





















`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的风扇功能"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#fanSpeed",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"fanSpeed"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"speed"}),"（百分比）"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerFanMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"airConditionerFanMode"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"preset mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"samsungce.hoodFanSpeed"}),"（为支持智能风扇速度的抽油烟机创建单独的抽油烟机风扇实体）"]}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"speed"}),"（百分比）、",(0,i.jsx)(r.code,{children:"preset mode"})]})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"灯light",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯light",children:"#"}),"灯（Light）"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 灯允许您控制具有灯光相关功能的设备。SmartThings 设备要被表示为灯实体（light entity），除了 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switch"})})," 能力之外，还必须具有以下一项或多项能力。"]}),`





















`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的灯光功能"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switchLevel",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switchLevel"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"brightness"})," 和 ",(0,i.jsx)(r.code,{children:"transition"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#colorControl",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"colorControl"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"color"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#colorTemperature",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"colorTemperature"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"color_temp"})})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"锁lock",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁lock",children:"#"}),"锁（Lock）"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 锁平台允许您控制具有 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#lock",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"lock"})})," 能力的设备，显示当前锁定状态并支持上锁和解锁命令。"]}),`
`,(0,i.jsxs)(r.h3,{id:"媒体播放器media-player",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器media-player",children:"#"}),"媒体播放器（Media player）"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 媒体播放器允许您控制具有媒体播放器相关功能的设备。SmartThings 设备要被表示为媒体播放器实体（media player entity），必须具有所有必需的能力。"}),`













































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的媒体播放器功能"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#audioMute",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"audioMute"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"volume_mute"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#audioVolume",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"audioVolume"})}),"（必需）"]}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"volume_up"}),"、",(0,i.jsx)(r.code,{children:"volume_down"}),"、",(0,i.jsx)(r.code,{children:"volume_set"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#audioTrackData",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"audioTrackData"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"media_title"})," 和 ",(0,i.jsx)(r.code,{children:"media_artist"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#mediaPlayback",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"mediaPlayback"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"media_play"}),"、",(0,i.jsx)(r.code,{children:"media_pause"}),"、",(0,i.jsx)(r.code,{children:"media_stop"}),"、",(0,i.jsx)(r.code,{children:"media_next_track"}),"、",(0,i.jsx)(r.code,{children:"media_previous_track"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#mediaInputSource",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"mediaInputSource"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"select_source"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#mediaPlaybackRepeat",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"mediaPlaybackRepeat"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"repeat_set"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#mediaPlaybackShuffle",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"mediaPlaybackShuffle"})})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"shuffle_set"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.soundmode"})}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"select_sound_mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switch"})})}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"turn_on"}),"、",(0,i.jsx)(r.code,{children:"turn_off"})]})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"数字number",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 数字平台允许您控制以下能力的数值："}),`





















`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"数字实体"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.washerRinseCycles"})}),(0,i.jsx)(r.td,{children:"洗衣机漂洗次数"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"samsungce.hoodFanSpeed"}),"（在抽油烟机组件上）"]}),(0,i.jsx)(r.td,{children:"抽油烟机风扇速度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatCoolingSetpoint"})}),"（在 cooler、freezer 或 onedoor 组件上）"]}),(0,i.jsx)(r.td,{children:"冰箱温度"})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"场景scene",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景scene",children:"#"}),"场景（Scene）"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 场景平台允许您激活在 SmartThings 中定义的场景。每个 SmartThings 场景都会创建一个场景实体。"}),`
`,(0,i.jsxs)(r.h3,{id:"选择select",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 选择平台允许您配置设备选项。某些能力需要先在设备上启用远程控制才能更改。"}),`
`,(0,i.jsx)(r.p,{children:"以下 SmartThings 能力支持选择实体："}),`












































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.th,{children:"SmartThings 能力"})})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.picturemode"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.washerSoilLevel"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.washerSpinLevel"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.washerWaterTemperature"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#dishwasherOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"dishwasherOperatingState"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#dryerOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"dryerOperatingState"})})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.autoDispenseDetergent"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.dishwasherWashingOptions"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.dustFilterAlarm"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.flexibleAutoDispenseDetergent"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.lamp"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#washerOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"washerOperatingState"})})})})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"传感器sensor",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 传感器平台允许您查看具有传感器相关功能的设备。设备支持的每个属性（见下文）都会创建一个传感器实体。"}),`

























































































































































































































































































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的实体"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#activityLightingMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"activityLightingMode"})})}),(0,i.jsx)(r.td,{children:"活动照明模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"airConditionerMode"})})}),(0,i.jsx)(r.td,{children:"空调模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#airQualitySensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"airQualitySensor"})})}),(0,i.jsx)(r.td,{children:"空气质量"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#alarm",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"alarm"})})}),(0,i.jsx)(r.td,{children:"警报"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#atmosphericPressureMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"atmosphericPressureMeasurement"})})}),(0,i.jsx)(r.td,{children:"大气压"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#audioVolume",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"audioVolume"})})}),(0,i.jsx)(r.td,{children:"音量"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#battery",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"battery"})})}),(0,i.jsx)(r.td,{children:"电池"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#bodyMassIndexMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"bodyMassIndexMeasurement"})})}),(0,i.jsx)(r.td,{children:"身体质量指数"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#bodyWeightMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"bodyWeightMeasurement"})})}),(0,i.jsx)(r.td,{children:"体重"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#carbonDioxideMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"carbonDioxideMeasurement"})})}),(0,i.jsx)(r.td,{children:"二氧化碳"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#carbonMonoxideDetector",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"carbonMonoxideDetector"})})}),(0,i.jsx)(r.td,{children:"一氧化碳探测器"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#carbonMonoxideMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"carbonMonoxideMeasurement"})})}),(0,i.jsx)(r.td,{children:"一氧化碳"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.cooktopOperatingState"})}),(0,i.jsx)(r.td,{children:"灶台运行状态"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.waterFilter"})}),(0,i.jsx)(r.td,{children:"滤水器使用情况"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#dishwasherOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"dishwasherOperatingState"})})}),(0,i.jsxs)(r.td,{children:["机器状态",(0,i.jsx)(r.br,{}),"任务状态",(0,i.jsx)(r.br,{}),"完成时间"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#dryerMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"dryerMode"})})}),(0,i.jsx)(r.td,{children:"烘干机模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#dryerOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"dryerOperatingState"})})}),(0,i.jsxs)(r.td,{children:["机器状态",(0,i.jsx)(r.br,{}),"任务状态",(0,i.jsx)(r.br,{}),"完成时间"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#dustHealthConcern",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"dustHealthConcern"})})}),(0,i.jsx)(r.td,{children:"PM10 健康关注"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#dustSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"dustSensor"})})}),(0,i.jsxs)(r.td,{children:["PM10",(0,i.jsx)(r.br,{}),"PM2.5"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#energyMeter",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"energyMeter"})})}),(0,i.jsx)(r.td,{children:"能耗"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#equivalentCarbonDioxideMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"equivalentCarbonDioxideMeasurement"})})}),(0,i.jsx)(r.td,{children:"等效二氧化碳"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#fineDustHealthConcern",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"fineDustHealthConcern"})})}),(0,i.jsx)(r.td,{children:"PM2.5 健康关注"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#fineDustSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"fineDustSensor"})})}),(0,i.jsx)(r.td,{children:"PM2.5"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#formaldehydeMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"formaldehydeMeasurement"})})}),(0,i.jsx)(r.td,{children:"甲醛"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#gasMeter",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"gasMeter"})})}),(0,i.jsxs)(r.td,{children:["燃气表",(0,i.jsx)(r.br,{}),"燃气表热值",(0,i.jsx)(r.br,{}),"燃气表时间",(0,i.jsx)(r.br,{}),"燃气"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#illuminanceMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"illuminanceMeasurement"})})}),(0,i.jsx)(r.td,{children:"照度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#infraredLevel",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"infraredLevel"})})}),(0,i.jsx)(r.td,{children:"红外强度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#mediaInputSource",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"mediaInputSource"})})}),(0,i.jsx)(r.td,{children:"媒体输入源"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#mediaPlaybackRepeat",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"mediaPlaybackRepeat"})})}),(0,i.jsx)(r.td,{children:"媒体播放重复"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#mediaPlaybackShuffle",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"mediaPlaybackShuffle"})})}),(0,i.jsx)(r.td,{children:"媒体播放随机"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#mediaPlayback",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"mediaPlayback"})})}),(0,i.jsx)(r.td,{children:"媒体播放状态"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#odorSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"odorSensor"})})}),(0,i.jsx)(r.td,{children:"气味传感器"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#ovenMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"ovenMode"})})}),(0,i.jsx)(r.td,{children:"烤箱模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#ovenOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"ovenOperatingState"})})}),(0,i.jsxs)(r.td,{children:["机器状态",(0,i.jsx)(r.br,{}),"任务状态",(0,i.jsx)(r.br,{}),"完成时间"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#ovenSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"ovenSetpoint"})})}),(0,i.jsx)(r.td,{children:"设定值"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#powerConsumptionReport",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"powerConsumptionReport"})})}),(0,i.jsxs)(r.td,{children:["能耗差值",(0,i.jsx)(r.br,{}),"功率能耗",(0,i.jsx)(r.br,{}),"节省能耗",(0,i.jsx)(r.br,{}),"功率",(0,i.jsx)(r.br,{}),"能耗"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#powerMeter",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"powerMeter"})})}),(0,i.jsx)(r.td,{children:"功率"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#powerSource",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"powerSource"})})}),(0,i.jsx)(r.td,{children:"电源来源"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"relativeBrightness"})}),(0,i.jsx)(r.td,{children:"亮度强度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#refrigerationSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"refrigerationSetpoint"})})}),(0,i.jsx)(r.td,{children:"设定值"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#relativeHumidityMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"relativeHumidityMeasurement"})})}),(0,i.jsx)(r.td,{children:"湿度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#robotCleanerCleaningMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"robotCleanerCleaningMode"})})}),(0,i.jsx)(r.td,{children:"清扫模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#robotCleanerMovement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"robotCleanerMovement"})})}),(0,i.jsx)(r.td,{children:"移动"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#robotCleanerTurboMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"robotCleanerTurboMode"})})}),(0,i.jsx)(r.td,{children:"强力模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.cooktopHeatingPower"})}),(0,i.jsxs)(r.td,{children:["手动档位",(0,i.jsx)(r.br,{}),"加热模式"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.dryerOperatingState"})}),(0,i.jsx)(r.td,{children:"进度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.ehsDiverterValve"})}),(0,i.jsx)(r.td,{children:"三通阀位置"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.hoodFilter"})}),(0,i.jsx)(r.td,{children:"抽油烟机滤网使用情况"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.washerOperatingState"})}),(0,i.jsx)(r.td,{children:"进度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.waterConsumptionReport"})}),(0,i.jsx)(r.td,{children:"用水量"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#signalStrength",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"signalStrength"})})}),(0,i.jsxs)(r.td,{children:["链路质量",(0,i.jsx)(r.br,{}),"信号强度"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#smokeDetector",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"smokeDetector"})})}),(0,i.jsx)(r.td,{children:"烟雾探测器"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"temperatureMeasurement"})})}),(0,i.jsx)(r.td,{children:"温度"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatCoolingSetpoint"})})}),(0,i.jsx)(r.td,{children:"制冷设定点"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatFanMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatFanMode"})})}),(0,i.jsx)(r.td,{children:"风扇模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatHeatingSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatHeatingSetpoint"})})}),(0,i.jsx)(r.td,{children:"制热设定点"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatMode"})})}),(0,i.jsx)(r.td,{children:"模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatOperatingState"})})}),(0,i.jsx)(r.td,{children:"运行状态"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/deprecated#thermostatSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatSetpoint"})})}),(0,i.jsx)(r.td,{children:"设定点"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#threeAxis",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"threeAxis"})})}),(0,i.jsxs)(r.td,{children:["X 坐标",(0,i.jsx)(r.br,{}),"Y 坐标",(0,i.jsx)(r.br,{}),"Z 坐标"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#tvChannel",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"tvChannel"})})}),(0,i.jsxs)(r.td,{children:["电视频道",(0,i.jsx)(r.br,{}),"电视频道名称"]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#tvocMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"tvocMeasurement"})})}),(0,i.jsx)(r.td,{children:"挥发性有机化合物"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#ultravioletIndex",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"ultravioletIndex"})})}),(0,i.jsx)(r.td,{children:"紫外线指数"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#veryFineDustHealthConcern",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"veryFineDustHealthConcern"})})}),(0,i.jsx)(r.td,{children:"PM1.0 健康关注"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#veryFineDustSensor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"veryFineDustSensor"})})}),(0,i.jsx)(r.td,{children:"PM1.0"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#voltageMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"voltageMeasurement"})})}),(0,i.jsx)(r.td,{children:"电压"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#washerMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"washerMode"})})}),(0,i.jsx)(r.td,{children:"洗衣机模式"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#washerOperatingState",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"washerOperatingState"})})}),(0,i.jsxs)(r.td,{children:["机器状态",(0,i.jsx)(r.br,{}),"任务状态",(0,i.jsx)(r.br,{}),"完成时间"]})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"开关",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 开关平台让您可以控制具有 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switch"})})," 能力（capability）、且尚未由更具体平台表示的设备。它还会为以下能力创建开关："]}),`









































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.th,{children:"SmartThings 能力"})})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"custom.dryerWrinklePrevent"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.airConditionerBeep"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.airConditionerLighting"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.dishwasherWashingOptions"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.powerCool"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.powerFreeze"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.sabbathMode"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.steamClosetAutoCycleLink"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.steamClosetKeepFreshMode"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.steamClosetSanitizeMode"})})}),(0,i.jsx)(r.tr,{children:(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"samsungce.washerBubbleSoak"})})})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"时间",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 时间平台让您可以控制受支持设备上勿扰模式的开始和结束时间。"}),`
`,(0,i.jsxs)(r.h3,{id:"更新",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 更新平台让您可以更新具有 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#firmwareUpdate",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"firmwareUpdate"})})," 能力的设备固件。"]}),`
`,(0,i.jsxs)(r.h3,{id:"吸尘器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#吸尘器",children:"#"}),"吸尘器"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 吸尘器平台让您可以控制具有 ",(0,i.jsx)(r.code,{children:"samsungce.robotCleanerOperatingState"})," 能力的设备，显示吸尘器状态并控制设备。"]}),`
`,(0,i.jsxs)(r.h3,{id:"阀门",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#阀门",children:"#"}),"阀门"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 阀门平台让您可以控制具有 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#valve",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"valve"})})," 能力的设备，显示阀门状态并进行开启和关闭操作。"]}),`
`,(0,i.jsxs)(r.h3,{id:"热水器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器",children:"#"}),"热水器"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 热水器平台让您可以控制提供热水的热泵。设备必须具备以下所有能力，才能由热水器实体表示："}),`





































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"SmartThings 能力"}),(0,i.jsx)(r.th,{children:"Home Assistant 中相关的热水器功能"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#switch",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"switch"})}),"（必需）"]}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"turn on"}),"、",(0,i.jsx)(r.code,{children:"turn off"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/proposed#airConditionerMode",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"airConditionerMode"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"operation mode"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#temperatureMeasurement",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"temperatureMeasurement"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"temperature"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"custom.thermostatSetpointControl"}),"（必需）"]}),(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"min temp"}),"、",(0,i.jsx)(r.code,{children:"max temp"})]})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/docs/devices/capabilities/capabilities-reference#thermostatCoolingSetpoint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.code,{children:"thermostatCoolingSetpoint"})}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"target temp"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"samsungce.ehsThermostat"}),"（必需）"]}),(0,i.jsx)(r.td,{})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsxs)(r.td,{children:[(0,i.jsx)(r.code,{children:"custom.outingMode"}),"（必需）"]}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.code,{children:"away mode"})})]})]})]}),`
`,(0,i.jsxs)(r.h2,{id:"故障排除",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"需要 SmartThings API 套餐"}),`
`,(0,i.jsxs)(r.h3,{id:"症状smartthings-api-plan-required",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状smartthings-api-plan-required",children:"#"}),'症状："SmartThings API Plan required"']}),`
`,(0,i.jsxs)(r.p,{children:["设置因该错误而停止。如果集成已经设置，它会列在",(0,i.jsx)(r.strong,{children:"需要注意"}),'之下，并且命令会失败，提示"SmartThings subscription required. Reconnect your SmartThings account to restore access."']}),`
`,(0,i.jsxs)(r.h4,{id:"描述",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(r.p,{children:"当您的 Samsung 账户没有有效的 API 计划时，SmartThings 会拒绝请求。对于个人用户，这是 Developer Plan。"}),`
`,(0,i.jsxs)(r.h4,{id:"解决方法",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["在 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/console/service-integrations/manage-plans",rel:"noopener noreferrer",target:"_blank",children:"SmartThings Developer Center"})," 中订阅一个计划。"]}),`
`,(0,i.jsxs)(r.li,{children:["如果错误在设置过程中出现，请检查您的 Personal Access Token 是否已选择 ",(0,i.jsx)(r.strong,{children:"Applications"})," 范围。"]}),`
`,(0,i.jsxs)(r.li,{children:["如果集成列在",(0,i.jsx)(r.strong,{children:"需要注意"}),"之下，请选择",(0,i.jsx)(r.strong,{children:"重新配置"}),"并重新进行身份验证。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"SmartThings API 配额已超出"}),`
`,(0,i.jsxs)(r.h3,{id:"症状smartthings-api-quota-exceeded",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状smartthings-api-quota-exceeded",children:"#"}),'症状："SmartThings API quota exceeded"']}),`
`,(0,i.jsx)(r.p,{children:"设置因该错误而停止，命令执行时出现该错误，或者集成无法完成加载，Home Assistant 持续重试设置。"}),`
`,(0,i.jsxs)(r.h4,{id:"描述-1",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(r.p,{children:"您的 SmartThings API 计划对 API 调用次数有限制。根据 SmartThings 的说法，Developer Plan 允许每个账户每月 100,000 次调用。当达到限制时，SmartThings 会拒绝请求，直到有更多配额可用。"}),`
`,(0,i.jsxs)(r.h4,{id:"解决方法-1",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["在 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/console/dashboard",rel:"noopener noreferrer",target:"_blank",children:"SmartThings Developer Center"})," 的 Service Integrations 仪表盘上检查您的使用情况。"]}),`
`,(0,i.jsxs)(r.li,{children:["如果已达到限制，请等待配额再次可用，或在 ",(0,i.jsx)(r.a,{href:"https://developer.smartthings.com/console/service-integrations/manage-plans",rel:"noopener noreferrer",target:"_blank",children:"SmartThings Developer Center"})," 中更改您的计划。"]}),`
`,(0,i.jsx)(r.li,{children:"Home Assistant 会自行重试设置。如果配额再次可用后集成仍然无法加载，请重新加载它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"重新生成 API Access App 凭据后设置失败"}),`
`,(0,i.jsxs)(r.h3,{id:"症状api-access-app-凭据重新生成后设置失败",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状api-access-app-凭据重新生成后设置失败",children:"#"}),"症状：API Access App 凭据重新生成后设置失败"]}),`
`,(0,i.jsx)(r.p,{children:"在 SmartThings 中重新生成 Home Assistant API Access App 的客户端 ID 和密钥后，登录 SmartThings 时设置或重新验证集成会失败。"}),`
`,(0,i.jsxs)(r.h4,{id:"描述-2",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(r.p,{children:"配置流程会尝试使用您 SmartThings 账户上已有的 Home Assistant API Access App（如果存在）。如果该 API Access App 的客户端 ID 和密钥在 SmartThings 中被重新生成，则存储在 Home Assistant 中的应用程序凭据将不再有效。"}),`
`,(0,i.jsxs)(r.h4,{id:"解决方法-2",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["在右上角，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(r.strong,{children:"应用程序凭据"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["删除 SmartThings 凭据。Home Assistant 创建的凭据以 ",(0,i.jsx)(r.strong,{children:"Created"})," 命名，后跟创建日期和时间。"]}),`
`,(0,i.jsx)(r.li,{children:"重新设置集成。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"启用调试日志",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用调试日志",children:"#"}),"启用调试日志"]}),`
`,(0,i.jsx)(r.p,{children:`如果启用了调试日志，集成会在日志中显示所有接收到的事件。日志会捕获该设备 5 秒内的事件，并返回一个包含设备状态和事件的 JSON 文件。
调试日志有助于诊断状态更新，例如通过选择按钮然后物理打开设备。`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["要启用调试日志，请按照",(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"启用调试日志的步骤"}),"操作。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"查看设备诊断",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看设备诊断",children:"#"}),"查看设备诊断"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 集成提供两个级别的诊断。要下载诊断信息，请按照",(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#download-diagnostics",children:"下载诊断信息的步骤"}),"操作。"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"设备诊断"}),"：包含单个设备的所有能力及其当前状态。这在排查特定设备问题时很有用——它准确显示设备向 SmartThings API 暴露了哪些能力、属性和属性值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"配置条目诊断"}),"：包含您 SmartThings 位置中所有能力和设备的信息，但不包含当前状态值。这有助于全面了解所有已连接设备的可用能力。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"缺少设备功能",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#缺少设备功能",children:"#"}),"缺少设备功能"]}),`
`,(0,i.jsx)(r.p,{children:"SmartThings 集成并不支持所有 SmartThings 能力。仅支持本文档中列出的能力。如果您的设备某项功能在 Home Assistant 中不可用，可能有以下几种原因："}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["要查看当前已实现哪些能力，请查看",(0,i.jsx)(r.a,{href:"#supported-functionality",children:"支持的功能"}),`部分。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"您要找的能力可能尚未被此集成支持。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["要查看 API 中是否为您的设备提供了所需的能力，请查看 ",(0,i.jsx)(r.a,{href:"https://my.smartthings.com/advanced/devices",rel:"noopener noreferrer",target:"_blank",children:"SmartThings Developer Portal"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"某些设备功能仅在 SmartThings 应用中可用，不会通过 API 暴露。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["如果该能力在 SmartThings API 中可用但尚未被此集成支持，您可以通过创建 ",(0,i.jsx)(r.a,{href:"https://github.com/orgs/home-assistant/discussions?discussions_q=is%3Aopen+label%3A%22integration%3A+smartthings%22",rel:"noopener noreferrer",target:"_blank",children:"GitHub Discussion"}),` 来请求支持。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"请勿为功能请求创建 GitHub Issue，因为 Issue 用于错误报告。"}),`
`,(0,i.jsxs)(r.li,{children:["创建功能请求时，请附上缺少功能的设备的",(0,i.jsx)(r.a,{href:"#viewing-device-diagnostics",children:"设备诊断"}),"。这有助于确定您的设备暴露了哪些能力，并加快实现速度。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"smartthings-社区",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#smartthings-社区",children:"#"}),"SmartThings 社区"]}),`
`,(0,i.jsxs)(r.p,{children:["SmartThings 集成由于支持的设备和能力范围广泛而较为复杂。如果您需要社区支持或想与其他 SmartThings 用户讨论设备集成话题，可以加入 ",(0,i.jsx)(r.a,{href:"https://discord.gg/EJYdwMCz7K",rel:"noopener noreferrer",target:"_blank",children:"SmartThings Integration Discord 社区"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"移除集成",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsxs)(r.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(r.strong,{children:"删除"}),"。"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"设备"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"集线器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"服务"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["要确认，请选择",(0,i.jsx)(r.strong,{children:"删除"}),"。"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(r.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(r.strong,{children:"移除"}),"或",(0,i.jsx)(r.strong,{children:"保留"}),"。"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(r.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"打开 SmartThings 应用，从 SmartThings 中删除 Home Assistant 应用程序。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["或者，如果您尚未删除，请在 ",(0,i.jsx)(r.a,{href:"https://account.smartthings.com/tokens",rel:"noopener noreferrer",target:"_blank",children:"SmartThings 令牌页面"}),"上删除 Personal Access Token。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsmartthings.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"从-home-assistant-link-登录迁移",text:"从 Home Assistant Link 登录迁移",depth:3},{id:"重新进行身份验证",text:"重新进行身份验证",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"温控",text:"温控",depth:3},{id:"空调",text:"空调",depth:4},{id:"恒温器",text:"恒温器",depth:4},{id:"热泵区域",text:"热泵区域",depth:4},{id:"窗帘",text:"窗帘",depth:3},{id:"事件event",text:"事件（Event）",depth:3},{id:"风扇fan",text:"风扇（Fan）",depth:3},{id:"灯light",text:"灯（Light）",depth:3},{id:"锁lock",text:"锁（Lock）",depth:3},{id:"媒体播放器media-player",text:"媒体播放器（Media player）",depth:3},{id:"数字number",text:"数字（Number）",depth:3},{id:"场景scene",text:"场景（Scene）",depth:3},{id:"选择select",text:"选择（Select）",depth:3},{id:"传感器sensor",text:"传感器（Sensor）",depth:3},{id:"开关",text:"开关",depth:3},{id:"时间",text:"时间",depth:3},{id:"更新",text:"更新",depth:3},{id:"吸尘器",text:"吸尘器",depth:3},{id:"阀门",text:"阀门",depth:3},{id:"热水器",text:"热水器",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状smartthings-api-plan-required",text:'症状："SmartThings API Plan required"',depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状smartthings-api-quota-exceeded",text:'症状："SmartThings API quota exceeded"',depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状api-access-app-凭据重新生成后设置失败",text:"症状：API Access App 凭据重新生成后设置失败",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"启用调试日志",text:"启用调试日志",depth:3},{id:"查看设备诊断",text:"查看设备诊断",depth:3},{id:"缺少设备功能",text:"缺少设备功能",depth:3},{id:"smartthings-社区",text:"SmartThings 社区",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"SmartThings",headingTitle:"SmartThings",frontmatter:{title:"SmartThings",featured:!0,ha_release:.87,ha_domain:"smartthings",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Cloud Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@joostlek"],ha_platforms:["binary_sensor","button","climate","cover","diagnostics","event","fan","light","lock","media_player","number","scene","select","sensor","switch","time","update","vacuum","valve","water_heater"],description:"在 Home Assistant 中设置 SmartThings 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 SmartThings 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:c})}}]);