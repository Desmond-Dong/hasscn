"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4b"],{bz(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"mjpeg-ip-camera",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mjpeg-ip-camera",children:"#"}),"MJPEG IP Camera"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"MJPEG IP Camera"})," 集成 集成允许您将支持以 MJPEG（Motion JPEG）流式传输视频的 IP 摄像头集成到 Home Assistant 中。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["要使用此集成，您至少需要知道摄像头的视频流 URL。如果您不知道，可以尝试在 ",(0,r.jsx)(s.a,{href:"https://www.ispyconnect.com/cameras",rel:"noopener noreferrer",target:"_blank",children:"iSpy Camera Connection Database"})," 中查找。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 MJPEG IP Camera integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mjpeg",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mjpeg",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"MJPEG IP Camera"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"MJPEG URL"})}),"：摄像头提供视频的 URL，例如 ",(0,r.jsx)(s.code,{children:"http://192.168.1.21:2112/"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Still Image URL"})}),"：缩略图图片的 URL（如果摄像头支持该功能）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Username"})}),"：访问摄像头的用户名。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Password"})}),"：访问摄像头的密码。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Verify SSL"})}),"：验证此摄像头的 SSL 证书。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"此集成同时支持基本认证（basic）和摘要认证（digest），当使用用户名和密码时会自动检测使用哪种方式。"}),`
`,(0,r.jsxs)(s.h2,{id:"mjpeg-和静态图片-url-示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mjpeg-和静态图片-url-示例",children:"#"}),"MJPEG 和静态图片 URL 示例"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"Blue Iris Cameras / Blue Iris Server:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["MJPEG URL: ",(0,r.jsx)(s.code,{children:"http://IP:PORT/mjpg/CAMERASHORTNAME/video.mjpeg"})]}),`
`,(0,r.jsxs)(s.li,{children:["Still Image URL: ",(0,r.jsx)(s.code,{children:"http://IP:PORT/image/CAMERASHORTNAME"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"D-Link DCS-930L Wireless N 网络摄像头:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["MJPEG URL: ",(0,r.jsx)(s.code,{children:"http://IP/video/mjpg.cgi"})]}),`
`,(0,r.jsxs)(s.li,{children:["Still Image URL: ",(0,r.jsx)(s.code,{children:"http://IP/image.jpg"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"D-Link DCS-933L Wireless N 网络摄像头:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["MJPEG URL: ",(0,r.jsx)(s.code,{children:"http://IP:PORT/video/mjpg.cgi"})]}),`
`,(0,r.jsxs)(s.li,{children:["Still Image URL: ",(0,r.jsx)(s.code,{children:"http://IP:PORT/image/jpeg.cgi"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"OctoPrint (OctoPi):"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["MJPEG URL: ",(0,r.jsx)(s.code,{children:"http://IP/webcam/?action=stream"})]}),`
`,(0,r.jsxs)(s.li,{children:["Still Image URL: ",(0,r.jsx)(s.code,{children:"http://IP/webcam/?action=snapshot"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"旧版 Foscam / wanscam"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["MJPEG URL: ",(0,r.jsx)(s.code,{children:"http://IP:PORT/videostream.cgi"}),"（640x480 分辨率请添加 ",(0,r.jsx)(s.code,{children:"?resolution=32"}),"，320x240 分辨率请添加 ",(0,r.jsx)(s.code,{children:"?resolution=8"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:["Still Image URL: ",(0,r.jsx)(s.code,{children:"http://IP:PORT/snapshot.cgi"})]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmjpeg.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"mjpeg-和静态图片-url-示例",text:"MJPEG 和静态图片 URL 示例",depth:2}],title:"MJPEG IP Camera",headingTitle:"MJPEG IP Camera",frontmatter:{title:"MJPEG IP Camera",ha_release:"pre 0.7",ha_domain:"mjpeg",ha_category:["Cameras"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_platforms:["camera"],description:"关于如何在 Home Assistant 中集成 IP 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 IP 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);