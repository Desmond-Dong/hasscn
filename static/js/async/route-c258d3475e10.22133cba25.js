"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["89f"],{exx(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function o(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"irobot-roomba-and-braava",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#irobot-roomba-and-braava",children:"#"}),"iRobot Roomba and Braava"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Roomba"})," 集成 集成允许您控制 ",(0,i.jsx)(e.a,{href:"https://www.irobot.com/roomba",rel:"noopener noreferrer",target:"_blank",children:"iRobot Roomba"})," 扫地机器人或 ",(0,i.jsx)(e.a,{href:"https://www.irobot.com/braava",rel:"noopener noreferrer",target:"_blank",children:"iRobot Braava"})," m 系列拖地机器人。"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/screenshots/more-info-dialog-roomba.png"}),`
`]}),`
`,(0,i.jsx)(a.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
此 集成 集成已经过测试，确认可与 iRobot Roomba s9+、Roomba 980、Roomba 960、Roomba 890、Roomba Combo Essential 和 Braava jet m6 型号正常工作，但也应该适用于任何较旧的支持 Wi-Fi 的 Roomba 或 Braava，例如 690。目前它不适用于较新的 x05 Wi-Fi 型号，例如 Roomba 105、405 和 505。要进行自动发现，您需要重启 Roomba。例如，在 i7 或 980 上按住 clean 按钮最多 20 秒。`,(0,i.jsx)(e.a,{href:"https://homesupport.irobot.com/s/article/9087",rel:"noopener noreferrer",target:"_blank",children:"有关重启机器人的更多信息"}),"。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 iRobot Roomba and Braava device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=roomba",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=roomba",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"iRobot Roomba and Braava"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(a.P,{type:"warning",title:"Warning",children:(0,i.jsxs)(e.p,{children:[`
Roomba 的 MQTT 服务器只允许单个连接。Home Assistant 会保持该连接打开，因此 iRobot 应用程序会改为通过云端连接到您的 Roomba。有关更多信息，请参阅 `,(0,i.jsx)(e.a,{href:"https://github.com/NickWaterton/Roomba980-Python#firmware-2xx-notes",rel:"noopener noreferrer",target:"_blank",children:"Roomba 980 仓库"}),"。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"集成实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成实体",children:"#"}),"集成实体"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Roomba"})," 集成 集成将添加以下传感器。"]}),`
`,(0,i.jsx)(e.p,{children:"传感器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Battery（电池）"}),"：电池的状态"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Bin full（尘盒已满）"}),"（如果 Roomba 具备该功能）：尘盒是否已满"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Canceled missions（已取消的任务）"}),"：已取消任务的总数"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Charging（充电中）"}),"：机器人当前是否正在充电"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Failed missions（失败的任务）"}),"：失败任务的总数"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Successful missions（成功的任务）"}),"：成功任务的总数"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Average mission time（平均任务时间）"}),"：任务平均耗时"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Total missions（任务总数）"}),"：所有任务的总数"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Scrubs（擦洗次数）"}),"：机器人执行“擦洗”的总次数"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Total cleaning time（总清洁时间）"}),"：机器人用于清洁的总小时数"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Total cleaned area（总清洁面积）"}),"：机器人已清洁的总面积（平方米）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Signal strength（信号强度）"}),"：机器人报告的 Wi-Fi 信号强度，单位为 dBm。",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"获取您的凭据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取您的凭据",children:"#"}),"获取您的凭据"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 会在设置过程中发现机器人的 BLID（其设备标识符）并尝试获取其密码。您的 iRobot 账户密码并不是该集成所要求的密码。"}),`
`,(0,i.jsx)(e.p,{children:"要在设置过程中获取密码："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"关闭手机上的 iRobot 应用程序以及其他任何设备上的该应用。"}),`
`,(0,i.jsxs)(e.li,{children:["按照集成设置中的说明，让您的机器人进入获取密码所需的模式。按钮因型号而异：设置屏幕会要求您按住 ",(0,i.jsx)(e.strong,{children:"Home"}),"，或同时按住 ",(0,i.jsx)(e.strong,{children:"Home"})," 和 ",(0,i.jsx)(e.strong,{children:"Spot"}),"，直到机器人发出声音。"]}),`
`,(0,i.jsx)(e.li,{children:"在 30 秒内提交表单。然后 Home Assistant 会尝试从机器人获取密码。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:`如果 Home Assistant 要求您输入密码，则说明它无法从机器人获取密码。
某些型号（包括 Roomba j7）不通过这种本地方式提供其密码。`}),`
`,(0,i.jsxs)(e.h4,{id:"使用第三方工具获取机器人密码",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用第三方工具获取机器人密码",children:"#"}),"使用第三方工具获取机器人密码"]}),`
`,(0,i.jsxs)(e.p,{children:["第三方 ",(0,i.jsx)(e.code,{children:"dorita980"})," 工具提供了",(0,i.jsx)(e.a,{href:"https://github.com/koalazak/dorita980#how-to-get-your-usernameblid-and-password",rel:"noopener noreferrer",target:"_blank",children:"获取机器人凭据的云端方法"}),`。
Home Assistant 不维护、审查或支持此工具。
其说明要求您向该工具提供您的 iRobot 账户凭据。
如果您选择使用它，请在继续之前查看其仓库中的说明和安全影响。
您无需在 Home Assistant 设备上安装该工具。`]}),`
`,(0,i.jsx)(e.p,{children:`如果您通过外部方法获取了机器人密码，请在 Home Assistant 设置表单中输入该密码，而不是您的 iRobot 账户密码。
Home Assistant 在发现过程中已经找到了 BLID。`}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"提交密码后集成向导显示“无法连接”"}),"：在尝试恢复出厂设置（这可能是一个繁琐的过程）之前，请尝试在 Roomba 正在运行（即正在清洁）时在集成向导中提交密码。为便于操作，请避免打开应用程序来启动手动任务，而是直接按下设备上的物理 clean 按钮来启动手动任务。这在某些型号上似乎可以解决该问题，因为它们只在主动运行时才响应查询。"]}),`
`,(0,i.jsx)(e.p,{children:"如果这仍然无法解决问题，请对该型号进行恢复出厂设置。"}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(o,{...s})}):o(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Froomba.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"集成实体",text:"集成实体",depth:2},{id:"获取您的凭据",text:"获取您的凭据",depth:3},{id:"使用第三方工具获取机器人密码",text:"使用第三方工具获取机器人密码",depth:4},{id:"故障排除",text:"故障排除",depth:2}],title:"iRobot Roomba and Braava",headingTitle:"iRobot Roomba and Braava",frontmatter:{title:"iRobot Roomba and Braava",ha_release:.51,ha_domain:"roomba",ha_integration_type:"device",ha_category:["Cleaning"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@pschmitt","@cyr-ius","@shenxn"],ha_platforms:["binary_sensor","diagnostics","sensor","vacuum"],description:"有关如何在 Home Assistant 中集成支持 Wi-Fi 的 Roomba 和 Braava 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成支持 Wi-Fi 的 Roomba 和 Braava 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);