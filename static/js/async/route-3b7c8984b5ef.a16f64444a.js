"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["r7w"],{cov(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function h(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"honeywell-lyric",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#honeywell-lyric",children:"#"}),"Honeywell Lyric"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Honeywell Lyric"})," 集成 将 Lyric 温控器平台接入 Home Assistant。"]}),`
`,(0,n.jsxs)(s.h2,{id:"设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,n.jsxs)(s.p,{children:["要设置此集成，您首先",(0,n.jsx)(s.strong,{children:"必须"}),"使用与 Resideo 账户相同的电子邮箱地址在 Honeywell 注册一个开发者账户："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往",(0,n.jsx)(s.a,{href:"https://developer.honeywellhome.com",rel:"noopener noreferrer",target:"_blank",children:"开发者网站"}),"并注册一个账户。"]}),`
`,(0,n.jsxs)(s.li,{children:["接下来，通过 ",(0,n.jsx)(s.code,{children:"My Apps"})," 部分创建一个",(0,n.jsx)(s.a,{href:"https://developer.honeywellhome.com/user/me/apps/add",rel:"noopener noreferrer",target:"_blank",children:"新应用"}),`。
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"应用名称：您可以使用任何名称，但不能包含特殊字符。"}),`
`,(0,n.jsxs)(s.li,{children:["回调 URL：",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})]}),`
`,(0,n.jsxs)(s.li,{children:["该应用会自动获得批准。要查看 ",(0,n.jsx)(s.strong,{children:"Consumer Key"})," 和 ",(0,n.jsx)(s.strong,{children:"Consumer Secret"})," 的值，请选择该应用的名称。复制这些值，稍后您会用到它们。"]}),`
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
`,(0,n.jsx)(s.p,{children:"然后您就可以在 Home Assistant 中添加该集成。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Honeywell Lyric hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lyric",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lyric",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Honeywell Lyric"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["集成设置时会要求输入 ",(0,n.jsx)(s.strong,{children:"Client ID"})," 和 ",(0,n.jsx)(s.strong,{children:"Client Secret"}),"。它们对应您在 Honeywell 开发者网站上创建的应用中的 ",(0,n.jsx)(s.strong,{children:"Consumer Key"})," 和 ",(0,n.jsx)(s.strong,{children:"Consumer Secret"})," 值。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials.html",children:"应用凭据"}),"。"]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
在设置过程中，您将被重定向到 Honeywell 进行登录。请在此处使用您常用的 Resideo/Honeywell Home 账户，而不是您在开发者网站上创建的开发者账户。这是两个独立的账户，即使它们使用相同的电子邮箱地址。`})}),`
`,(0,n.jsxs)(s.h2,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsx)(s.p,{children:"此集成提供以下二进制传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备配对已启用"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示温控器是否处于配对模式，以及是否可以接受新的房间传感器配件。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"选择select",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"房间优先级"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：控制温控器使用哪个房间传感器进行温度读数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"选项"}),"：",(0,n.jsx)(s.strong,{children:"Follow me"}),"，以及每个已配对房间传感器的名称（例如“卧室”或“办公室”）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：至少配有一个房间传感器的 T9 和 T10 温控器。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"此集成提供以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"室内温度"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：温控器报告的温度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"室内湿度"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：温控器报告的湿度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"室外温度"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：Lyric 报告的室外温度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"室外湿度"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：Lyric 报告的室外湿度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"下一时段时间"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：温控器下次切换到另一个设定点的时间。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"设定点状态"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：温控器当前设定点的描述，例如 ",(0,n.jsx)(s.em,{children:"Following Schedule"}),"（跟随日程）、",(0,n.jsx)(s.em,{children:"Held Permanently"}),"（永久保持）或 ",(0,n.jsx)(s.em,{children:"Held until"}),"（保持至）某个给定时间。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"日程状态"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：温控器当前的日程状态，例如 ",(0,n.jsx)(s.em,{children:"Resume"}),"（恢复）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"对于与温控器配对的每个房间传感器配件，都会创建一组额外的传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"房间温度"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：房间传感器配件报告的温度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"房间湿度"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：房间传感器配件报告的湿度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"房间平均温度"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：在该房间中测得的平均温度。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"紧急供暖"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：打开或关闭紧急供暖。开启时，温控器的气候实体会将其模式显示为 ",(0,n.jsx)(s.strong,{children:"Heat"}),"（制热）。关闭它会将温控器恢复为 ",(0,n.jsx)(s.strong,{children:"Heat"}),"（制热）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：提供紧急供暖模式的温控器，通常是控制带有辅助热源的热泵的温控器。"]}),`
`]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flyric.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"选择select",text:"选择（Select）",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2}],title:"Honeywell Lyric",headingTitle:"Honeywell Lyric",frontmatter:{title:"Honeywell Lyric",ha_release:2021.3,ha_domain:"lyric",ha_integration_type:"hub",ha_category:["Thermostats & heating"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@timmo001"],ha_platforms:["binary_sensor","climate","select","sensor","switch"],description:"如何将 Honeywell Lyric 集成接入 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Honeywell Lyric 集成接入 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);