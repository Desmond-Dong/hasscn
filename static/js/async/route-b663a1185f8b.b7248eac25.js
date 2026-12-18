"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["csr"],{mVq(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"vivotek",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vivotek",children:"#"}),"VIVOTEK"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"VIVOTEK"})," 集成 允许您将 VIVOTEK 网络摄像头集成到 Home Assistant 中。"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 将通过其服务器提供图像，使您可以在网络外部查看您的网络摄像头。端点为 ",(0,n.jsx)(s.code,{children:"/api/camera_proxy/camera.[name]"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 VIVOTEK device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vivotek",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vivotek",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"VIVOTEK"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"ip_address"})}),"：摄像头的 IP 地址，例如 ",(0,n.jsx)(s.code,{children:"192.168.1.2"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"port"})}),"：端口号。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"name"})}),"：摄像头的名称。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"username"})}),"：访问摄像头的用户名。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"password"})}),"：访问摄像头的密码。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"authentication"})}),"：验证请求的类型，使用 ",(0,n.jsx)(s.code,{children:"basic"})," 或 ",(0,n.jsx)(s.code,{children:"digest"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"security_level"})}),"：访问摄像头的用户的安全级别。可以是 ",(0,n.jsx)(s.code,{children:"admin"})," 或 ",(0,n.jsx)(s.code,{children:"viewer"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"ssl"})}),"：启用或禁用 SSL。设置为 false 以使用仅支持 HTTP 的摄像头。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"verify_ssl"})}),"：启用或禁用 SSL 证书验证。设置为 false 以使用仅支持 HTTP 的摄像头，或者您拥有自签名 SSL 证书且尚未安装 CA 证书以启用验证。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"framerate"})}),"：视频流的每秒帧数（FPS）。可能会对网络造成大量流量和/或对摄像头造成沉重负载。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"stream_path"})}),"：此参数允许您覆盖视频流路径。默认值为 ",(0,n.jsx)(s.code,{children:"live.sdp"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在自动化中使用-vivotek-摄像头",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用-vivotek-摄像头",children:"#"}),"在自动化中使用 VIVOTEK 摄像头"]}),`
`,(0,n.jsx)(s.p,{children:"VIVOTEK 提供摄像头实体（entity）。要在自动化或脚本中使用 VIVOTEK 摄像头，请使用共享的摄像头动作之一，并选择您的 VIVOTEK 摄像头作为目标。"}),`
`,(0,n.jsx)(s.p,{children:"要在自动化或脚本中使用摄像头动作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(s.strong,{children:"Create automation"})," > ",(0,n.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,n.jsx)(s.strong,{children:"When"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您要控制的内容。在 ",(0,n.jsx)(s.strong,{children:"By target"})," 下，选择您的 VIVOTEK 摄像头。"]}),`
`,(0,n.jsx)(s.li,{children:"从该目标显示的动作中，选择您要使用的摄像头动作。"}),`
`,(0,n.jsx)(s.li,{children:"设置所需的字段（如有）。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["支持的摄像头动作包括 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/camera.enable_motion_detection/index.html",children:(0,n.jsx)(s.strong,{children:"Enable camera motion detection"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/actions/camera.disable_motion_detection/index.html",children:(0,n.jsx)(s.strong,{children:"Disable camera motion detection"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/actions/camera.snapshot/index.html",children:(0,n.jsx)(s.strong,{children:"Take camera snapshot"})})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/camera.play_stream/index.html",children:(0,n.jsx)(s.strong,{children:"Play camera stream"})}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"对于 VIVOTEK 摄像头，移动侦测动作会启用或禁用摄像头上配置的第一个事件。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvivotek.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"在自动化中使用-vivotek-摄像头",text:"在自动化中使用 VIVOTEK 摄像头",depth:2}],title:"VIVOTEK",headingTitle:"VIVOTEK",frontmatter:{title:"VIVOTEK",ha_release:.99,ha_domain:"vivotek",ha_integration_type:"device",ha_category:["Cameras"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@HarlemSquirrel"],ha_platforms:["camera"],description:"关于如何在 Home Assistant 中集成 VIVOTEK 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 VIVOTEK 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);