"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["osb"],{rIT(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"generic-camera",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#generic-camera",children:"#"}),"Generic Camera"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Generic Camera"})," 集成允许您将任何 IP 摄像头或其他 URL 集成到 Home Assistant 中。可以使用模板动态生成 URL。"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 将通过其服务器提供图像，使您可以在网络外部查看 IP 摄像头。端点为 ",(0,i.jsx)(s.code,{children:"/api/camera_proxy/camera.[name]"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Generic Camera device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=generic",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=generic",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Generic Camera"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["您必须在 ",(0,i.jsx)(s.strong,{children:"Still Image URL"})," 或 ",(0,i.jsx)(s.strong,{children:"Stream Source URL"})," 字段中的至少一个输入 URL，其余字段为可选。"]}),`
`,(0,i.jsxs)(s.p,{children:["URL 字段中允许使用",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"，可用于根据传感器的状态选择不同的图像或对 URL 进行参数化。模板的有效性和网络访问将在配置步骤中进行检查。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Still Image URL"})}),"：摄像头提供图像的 URL，例如 ",(0,i.jsx)(s.code,{children:"http://192.168.1.21:2112/"}),"。可以是",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"。URL 中允许包含用户名和密码，但如果未提供，则在身份验证期间将使用 ",(0,i.jsx)(s.code,{children:"Username"})," 和 ",(0,i.jsx)(s.code,{children:"Password"})," 设置。必须提供 still_image_url 或 stream_source 中的至少一个。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Stream Source"})}),"：摄像头提供实时视频流的 URL，例如 ",(0,i.jsx)(s.code,{children:"rtsp://192.168.1.21:554/"}),"。可以是",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"。URL 中允许包含用户名和密码，但如果未提供，则在身份验证期间将使用 ",(0,i.jsx)(s.code,{children:"Username"})," 和 ",(0,i.jsx)(s.code,{children:"Password"})," 设置。必须提供 still_image_url 或 stream_source 中的至少一个。请注意，没有 still_image_url 的 stream_source 只有在配置了 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/stream/index.html",children:"stream 集成"}),"的情况下才能使用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：访问摄像头的用户名。请注意，这同时适用于 still_image_url 和 stream_source。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：访问摄像头的密码。请注意，这同时适用于 still_image_url 和 stream_source。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"More options"})}),"：重写摄像头的时间戳。这可能有助于解决来自 Wi-Fi 摄像头或某些品牌摄像头（例如 EZVIZ）的播放或崩溃问题。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsxs)(s.a,{href:"/home-assistant/examples/google_maps_card/",children:[`
    `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/camera/generic-google-maps.png",alt:"Screenshot showing Google Maps integration in Home Assistant front end."}),`
    示例：Generic 摄像头平台指向动态 Google 地图图像。
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/camera/generic-google-maps.png",alt:"Screenshot showing Google Maps integration in Home Assistant front end."}),`
  示例：Generic 摄像头平台指向动态 Google 地图图像。
`]})]}),(0,i.jsx)(s.a,{href:"/home-assistant/examples/google_maps_card/",children:`
`}),(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{href:"/home-assistant/examples/google_maps_card/"}),(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(s.p,{children:"在本节中，您可以找到一些如何使用此摄像头平台的实际示例。"}),`
`,(0,i.jsxs)(s.h3,{id:"来自美国国家气象局的天气图",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#来自美国国家气象局的天气图",children:"#"}),"来自美国国家气象局的天气图"]}),`
`,(0,i.jsx)(s.p,{children:"您可以将来自网络的 GIF 显示为静态图像。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Still Image URL: ",(0,i.jsx)(s.code,{children:"https://radar.weather.gov/ridge/standard/CONUS_0.gif"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"本地图像",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地图像",children:"#"}),"本地图像"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以使用此平台显示静态图像。只需将图像放在此处：",(0,i.jsx)(s.code,{children:"/config/www/your_image.png"})]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Still Image URL: ",(0,i.jsx)(s.code,{children:"https://127.0.0.1:8123/local/your_image.png"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"来自仅支持-http-的摄像头的图像",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#来自仅支持-http-的摄像头的图像",children:"#"}),"来自仅支持 HTTP 的摄像头的图像"]}),`
`,(0,i.jsx)(s.p,{children:"要访问仅可通过 HTTP 使用的摄像头，您必须关闭 SSL 验证。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Still Image URL: ",(0,i.jsx)(s.code,{children:"http://example.org/your_image.png"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"实时视频流",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实时视频流",children:"#"}),"实时视频流"]}),`
`,(0,i.jsxs)(s.p,{children:["要使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/stream/index.html",children:"stream"})," 集成访问同时具有快照和实时视频流 URL 的摄像头。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Still Image URL: ",(0,i.jsx)(s.code,{children:"http://194.218.96.92/jpg/image.jpg"})]}),`
`,(0,i.jsxs)(s.li,{children:["Stream Source: ",(0,i.jsx)(s.code,{children:"rtsp://user:pass@194.218.96.92:554"})]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果摄像头只有实时视频流 URL 而没有快照 URL，",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/stream/index.html",children:"stream"})," 集成也可以从实时视频流 URL 生成静态图像。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Stream Source: ",(0,i.jsx)(s.code,{children:"rtsp://user:pass@194.218.96.92:554"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"摄像头的受保护访问",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头的受保护访问",children:"#"}),"摄像头的受保护访问"]}),`
`,(0,i.jsx)(s.p,{children:"要访问需要受保护访问才能获取静态图像或实时视频流的摄像头（在我的情况下是 HIK）。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Still Image URL: ",(0,i.jsx)(s.code,{children:"http://192.168.1.100/ISAPI/Streaming/Channels/101/picture"})]}),`
`,(0,i.jsxs)(s.li,{children:["Stream Source: ",(0,i.jsx)(s.code,{children:"rtsp://USERNAME:PASSWORD@192.168.1.100:554/Streaming/Channels/102"})]}),`
`,(0,i.jsxs)(s.li,{children:["Verify SSL: ",(0,i.jsx)(s.code,{children:"false"})]}),`
`,(0,i.jsxs)(s.li,{children:["Username: ",(0,i.jsx)(s.code,{children:"user"})]}),`
`,(0,i.jsxs)(s.li,{children:["Password: ",(0,i.jsx)(s.code,{children:"pass"})]}),`
`,(0,i.jsxs)(s.li,{children:["Authentication: ",(0,i.jsx)(s.code,{children:"digest"})]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgeneric.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"示例",text:"示例",depth:2},{id:"来自美国国家气象局的天气图",text:"来自美国国家气象局的天气图",depth:3},{id:"本地图像",text:"本地图像",depth:3},{id:"来自仅支持-http-的摄像头的图像",text:"来自仅支持 HTTP 的摄像头的图像",depth:3},{id:"实时视频流",text:"实时视频流",depth:3},{id:"摄像头的受保护访问",text:"摄像头的受保护访问",depth:3}],title:"Generic Camera",headingTitle:"Generic Camera",frontmatter:{title:"Generic Camera",ha_release:"pre 0.7",ha_domain:"generic",ha_integration_type:"device",ha_category:["Cameras"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@davet2001"],ha_platforms:["camera","diagnostics"],description:"关于如何在 Home Assistant 中集成 IP 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 IP 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);