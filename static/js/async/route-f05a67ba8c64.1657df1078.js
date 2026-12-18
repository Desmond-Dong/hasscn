"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kph"],{caj(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"tesla-fleet",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tesla-fleet",children:"#"}),"Tesla Fleet"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Tesla Fleet"})," 集成 集成允许您通过 ",(0,n.jsx)(s.a,{href:"https://developer.tesla.com/",rel:"noopener noreferrer",target:"_blank",children:"Tesla Fleet API"})," 控制 Tesla 车辆和能源站点。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"您需要配置开发者凭据并托管一个公钥文件，以允许 Home Assistant 与您的 Tesla 账户通信。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["一个已验证邮箱的 ",(0,n.jsx)(s.a,{href:"https://tesla.com",rel:"noopener noreferrer",target:"_blank",children:"Tesla"})," 账户"]}),`
`,(0,n.jsxs)(s.li,{children:[`一个用于托管公钥文件的 Web 域名：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/addons/blob/master/nginx_proxy/DOCS.md",rel:"noopener noreferrer",target:"_blank",children:"NGINX Home Assistant SSL proxy 附加组件"}),"（推荐）"]}),`
`,(0,n.jsxs)(s.li,{children:["外部托管服务，例如 ",(0,n.jsx)(s.a,{href:"https://fleetkey.net",rel:"noopener noreferrer",target:"_blank",children:"FleetKey.net"})," 或 ",(0,n.jsx)(s.a,{href:"https://app.myteslamate.com/fleet",rel:"noopener noreferrer",target:"_blank",children:"MyTeslamate.com"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(d.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
中国区域目前不受此 集成 集成支持。`})}),`
`,(0,n.jsxs)(s.h2,{id:"tesla-开发者应用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tesla-开发者应用",children:"#"}),"Tesla 开发者应用"]}),`
`,(0,n.jsx)(s.p,{children:"创建一个 Tesla 开发者应用，将 Home Assistant 与 Tesla Fleet API 连接起来。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"创建开发者应用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://developer.tesla.com/request",rel:"noopener noreferrer",target:"_blank",children:"developer.tesla.com/request"})]}),`
`,(0,n.jsx)(s.li,{children:"从下拉菜单中选择您的 Tesla 账户"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"输入应用详情："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"应用名称：用于标识该应用的名称"}),`
`,(0,n.jsx)(s.li,{children:"描述：输入您的集成的简要描述"}),`
`,(0,n.jsx)(s.li,{children:'使用目的：说明您将如何使用该 API（例如 "Home Assistant"）'}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"配置客户端详情："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["OAuth Grant Type：选择 ",(0,n.jsx)(s.strong,{children:"Authorization Code and Machine-to-Machine"})]}),`
`,(0,n.jsxs)(s.li,{children:["Allowed Origin URL(s)：输入您域名的 URL，例如 ",(0,n.jsx)(s.code,{children:"https://yourdomain.com/"})]}),`
`,(0,n.jsxs)(s.li,{children:[`Allowed Redirect URI：输入以下之一：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果已启用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/my/index.html",children:(0,n.jsx)(s.code,{children:"My Home Assistant"})})," 集成（默认启用），则输入字面字符串 ",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Home Assistant 默认使用",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"此服务"}),"将请求重定向到您的实例。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果未启用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/my/index.html",children:(0,n.jsx)(s.code,{children:"My Home Assistant"})})," 集成，则输入 ",(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"Allowed Returned URL(s)：将此字段留空（非必填）"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"选择所需的 API 权限范围："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Vehicle Information（车辆必选）"}),`
`,(0,n.jsx)(s.li,{children:"Vehicle Location（推荐）"}),`
`,(0,n.jsx)(s.li,{children:"Vehicle Commands（推荐）"}),`
`,(0,n.jsx)(s.li,{children:"Energy Product Information（能源产品必选）"}),`
`,(0,n.jsx)(s.li,{children:"Energy Product Settings（推荐）"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"设置计费（可选）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Tesla 为个人使用提供每月 $10 的免费额度"}),`
`,(0,n.jsx)(s.li,{children:"如有需要，您可以稍后添加计费详情"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"保存您的凭据："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["创建应用后，前往 ",(0,n.jsx)(s.strong,{children:"View Details"})," > ",(0,n.jsx)(s.strong,{children:"Credentials & APIs"})]}),`
`,(0,n.jsxs)(s.li,{children:["记下您的 ",(0,n.jsx)(s.strong,{children:"Client ID"})," 和 ",(0,n.jsx)(s.strong,{children:"Client Secret"})," —— 配置 Home Assistant 时需要用到它们。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Tesla Fleet hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tesla_fleet",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tesla_fleet",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Tesla Fleet"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"添加应用凭据"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"输入您在 Tesla 开发者应用中的 Client ID 和 Client Secret。"}),`
`,(0,n.jsxs)(s.li,{children:["如果您已经配置了恰好一个 Tesla Fleet ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据（application credential）"}),"，此步骤将被跳过。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"与 Tesla 进行身份验证："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"您将被重定向到 Tesla 的登录页面。"}),`
`,(0,n.jsx)(s.li,{children:"输入您的 Tesla 账户凭据。"}),`
`,(0,n.jsxs)(s.li,{children:["在授权页面上，选择 ",(0,n.jsx)(s.strong,{children:"Select All"}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"Allow"}),"，以允许您之前选择的所有权限范围。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"重定向回 Home Assistant："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["确认您要 ",(0,n.jsx)(s.strong,{children:"Link account to Home Assistant"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"选择区域："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Home Assistant 会检测您的 Tesla 账户所在区域并自动为您选择，因此大多数人只需选择 ",(0,n.jsx)(s.strong,{children:"Submit"})," 即可。"]}),`
`,(0,n.jsx)(s.li,{children:"如果您的车辆或能源站点注册在其他区域，请在继续之前从列表中选择正确的区域。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"输入域名："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"输入您打算用于托管公钥的域名。"}),`
`,(0,n.jsx)(s.li,{children:"该域名应与您的源域名相同或是其子域名，并且必须使用有效的 SSL 证书。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"注册公钥："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["将显示的公钥上传到您在第 5 步中输入的域名下的 ",(0,n.jsx)(s.code,{children:".well-known/appspecific/com.tesla.3p.public-key.pem"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"安装虚拟钥匙："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"使用智能手机扫描二维码或输入地址，通过 Tesla 应用在您的车辆上安装您的公钥。"}),`
`,(0,n.jsx)(s.li,{children:"此过程需要对每辆车重复进行，2021 年之前制造的 Model S 和 Model X 车辆除外。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"使用-nginx-附加组件托管可选",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-nginx-附加组件托管可选",children:"#"}),"使用 NGINX 附加组件托管（可选）"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"创建 NGINX 配置："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"shell",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"echo"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'location /.well-known/appspecific/com.tesla.3p.public-key.pem {"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"root /share/tesla;"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"}'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /share/nginx_proxy_default_tesla.conf"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["将设置过程中显示的公钥复制到 ",(0,n.jsx)(s.code,{children:"/share/tesla"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"配置 NGINX 附加组件："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"Apps"})," > ",(0,n.jsx)(s.strong,{children:"NGINX Home Assistant SSL proxy"})," > ",(0,n.jsx)(s.strong,{children:"Configuration"})]}),`
`,(0,n.jsxs)(s.li,{children:["将 ",(0,n.jsx)(s.code,{children:"customize.active"})," 从 ",(0,n.jsx)(s.code,{children:"false"})," 改为 ",(0,n.jsx)(s.code,{children:"true"})]}),`
`,(0,n.jsxs)(s.li,{children:["将 ",(0,n.jsx)(s.code,{children:"config.default"})," 保持为默认值：",(0,n.jsx)(s.code,{children:"nginx_proxy_default*.conf"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`重启 NGINX 附加组件，并验证您的公钥可在以下地址访问：
`,(0,n.jsx)(s.code,{children:"https://yourdomain.com/.well-known/appspecific/com.tesla.3p.public-key.pem"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(s.p,{children:["当车辆处于唤醒状态时，该 集成 集成会每 10 分钟 轮询 一次每辆车。这一设计旨在让大多数用户保持在 Tesla 每月 $10 的免费额度内，您可以在 ",(0,n.jsx)(s.a,{href:"https://developer.tesla.com/en_US/dashboard",rel:"noopener noreferrer",target:"_blank",children:"Tesla Developer Dashboard"})," 中监控使用情况。能源产品 API 可免费使用。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您需要不同的轮询间隔，可以",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:"定义自定义轮询间隔"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"命令签名",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令签名",children:"#"}),"命令签名"]}),`
`,(0,n.jsx)(s.p,{children:"某些车辆（包括 2023 年底以来制造的所有车辆）要求车辆命令使用私钥进行签名。如果需要签名而密钥未正确设置，车辆 实体 实体上的所有 动作 动作都将失败并报错。"}),`
`,(0,n.jsxs)(s.p,{children:["您必须通过访问 ",(0,n.jsx)(s.code,{children:"https://tesla.com/_ak/YOUR_DOMAIN"}),` 并按照 Tesla 应用中的说明，将您的公钥添加到每辆此类车辆上。
如果您使用的是 iPhone，可能需要使用 Safari 打开该网页并完成设置。`]}),`
`,(0,n.jsxs)(s.p,{children:["更多详情请参阅 ",(0,n.jsx)(s.a,{href:"https://developer.tesla.com/docs/fleet-api/endpoints/vehicle-commands#key-pairing",rel:"noopener noreferrer",target:"_blank",children:"Tesla Fleet API 车辆命令文档"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"生成您自己的密钥对",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生成您自己的密钥对",children:"#"}),"生成您自己的密钥对"]}),`
`,(0,n.jsxs)(s.p,{children:["该 集成 集成会在 ",(0,n.jsx)(s.code,{children:"config/tesla_fleet.key"})," 自动生成一个私钥。您可以在配置集成之前将其替换为您自己的密钥（例如来自另一个 Home Assistant 实例的密钥）。您可以按照 ",(0,n.jsx)(s.a,{href:"https://developer.tesla.com/docs/fleet-api/getting-started/what-is-fleet-api#step-3-generate-a-public-private-key-pair",rel:"noopener noreferrer",target:"_blank",children:"Tesla 的文档"}),"生成您自己的密钥对。"]}),`
`,(0,n.jsxs)(s.h2,{id:"实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsx)(s.p,{children:"以下是 Tesla Fleet 集成中可用的实体。并非所有实体默认启用，也并非所有值始终可用。"}),`
`,(0,n.jsxs)(s.h3,{id:"车辆",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆",children:"#"}),"车辆"]}),`







































































































































































































































































































































































































































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Domain"}),(0,n.jsx)(s.th,{children:"Name"}),(0,n.jsx)(s.th,{children:"Enabled"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Battery heater"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Cabin overheat protection actively cooling"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Charge cable"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Charger has multiple phases"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Dashcam"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Front driver door"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Front driver window"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Front passenger door"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Front passenger window"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Preconditioning enabled"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Preconditioning"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Rear driver door"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Rear driver window"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Rear passenger door"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Rear passenger window"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Scheduled charging pending"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Status"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Tire pressure warning front left"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Tire pressure warning front right"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Tire pressure warning rear left"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Tire pressure warning rear right"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Trip charging"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"User present"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Button"}),(0,n.jsx)(s.td,{children:"Flash lights"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Button"}),(0,n.jsx)(s.td,{children:"HomeLink"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Button"}),(0,n.jsx)(s.td,{children:"Honk horn"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Button"}),(0,n.jsx)(s.td,{children:"Keyless driving"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Button"}),(0,n.jsx)(s.td,{children:"Play fart"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Button"}),(0,n.jsx)(s.td,{children:"Wake"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Climate"}),(0,n.jsx)(s.td,{children:"Cabin overheat protection"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Climate"}),(0,n.jsx)(s.td,{children:"Climate"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Cover"}),(0,n.jsx)(s.td,{children:"Charge port door"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Cover"}),(0,n.jsx)(s.td,{children:"Frunk"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Cover"}),(0,n.jsx)(s.td,{children:"Sunroof"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Cover"}),(0,n.jsx)(s.td,{children:"Trunk"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Cover"}),(0,n.jsx)(s.td,{children:"Vent windows"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Device tracker"}),(0,n.jsx)(s.td,{children:"Location"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Device tracker"}),(0,n.jsx)(s.td,{children:"Route"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Lock"}),(0,n.jsx)(s.td,{children:"Charge cable lock"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Lock"}),(0,n.jsx)(s.td,{children:"Lock"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Media player"}),(0,n.jsx)(s.td,{children:"Media player"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Number"}),(0,n.jsx)(s.td,{children:"Charge current"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Number"}),(0,n.jsx)(s.td,{children:"Charge limit"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Seat heater front left"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Seat heater front right"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Seat heater rear center"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Seat heater rear left"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Seat heater rear right"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Seat heater third row left"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Seat heater third row right"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Steering wheel heater"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Battery level"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Battery range"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Charge cable"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Charge energy added"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Charge rate"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Charger current"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Charger power"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Charger voltage"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Charging"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Destination"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Distance to arrival"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Driver temperature setting"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Estimate battery range"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Fast charger type"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Ideal battery range"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Inside temperature"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Odometer"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Outside temperature"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Passenger temperature setting"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Power"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Shift state"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Speed"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"State of charge at arrival"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Time to arrival"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Time to full charge"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Tire pressure front left"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Tire pressure front right"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Tire pressure rear left"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Tire pressure rear right"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Traffic delay"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Usable battery level"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Switch"}),(0,n.jsx)(s.td,{children:"Auto seat climate left"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Switch"}),(0,n.jsx)(s.td,{children:"Auto seat climate right"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Switch"}),(0,n.jsx)(s.td,{children:"Auto steering wheel heater"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Switch"}),(0,n.jsx)(s.td,{children:"Charge"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Switch"}),(0,n.jsx)(s.td,{children:"Defrost"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Switch"}),(0,n.jsx)(s.td,{children:"Sentry mode"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Update"}),(0,n.jsx)(s.td,{children:"Update"}),(0,n.jsx)(s.td,{children:"Yes"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"能源站点",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源站点",children:"#"}),"能源站点"]}),`



































































































































































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Domain"}),(0,n.jsx)(s.th,{children:"Name"}),(0,n.jsx)(s.th,{children:"Enabled"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Backup capable"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Grid services active"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Grid services enabled"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Binary sensor"}),(0,n.jsx)(s.td,{children:"Storm watch active"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Number"}),(0,n.jsx)(s.td,{children:"Backup reserve"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Number"}),(0,n.jsx)(s.td,{children:"Off grid reserve"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Allow export"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Select"}),(0,n.jsx)(s.td,{children:"Operation mode"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Battery power"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Consumer imported from battery"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Consumer imported from generator"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Consumer imported from grid"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Consumer imported from solar"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Energy left"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Generator exported"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Generator power"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid exported"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid exported from battery"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid exported from generator"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid exported from solar"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid imported"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid power"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid services exported"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid services imported"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Grid services power"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Home usage"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Island status"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Load power"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Percentage charged"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Solar exported"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Solar generated"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Solar power"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Total pack energy"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Version"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"VPP backup reserve"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Switch"}),(0,n.jsx)(s.td,{children:"Allow charging from grid"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Switch"}),(0,n.jsx)(s.td,{children:"Storm watch"}),(0,n.jsx)(s.td,{children:"Yes"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"壁挂式充电连接器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#壁挂式充电连接器",children:"#"}),"壁挂式充电连接器"]}),`






























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Domain"}),(0,n.jsx)(s.th,{children:"Name"}),(0,n.jsx)(s.th,{children:"Enabled"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Fault state"}),(0,n.jsx)(s.td,{children:"No"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Power"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"State"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sensor"}),(0,n.jsx)(s.td,{children:"Vehicle"}),(0,n.jsx)(s.td,{children:"Yes"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"tesla-fleet-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tesla-fleet-自动化示例",children:"#"}),"Tesla Fleet 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"您可以使用导航动作，在您上车之前让您的汽车为行程做好准备。"}),`
`,(0,n.jsxs)(s.p,{children:["对于有中途停靠点的行程，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/tesla_fleet.navigate_to_waypoints/index.html",children:"Navigate to waypoints"}),"，并按行程顺序提供 Google Place ID，最终目的地放在最后。"]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化导航到您的下一个约会",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化导航到您的下一个约会",children:"#"}),"自动化：导航到您的下一个约会"]}),`
`,(0,n.jsx)(s.p,{children:"在日历事件开始前半小时，将该事件的地点发送到汽车。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：Calendar：事件开始前 30 分钟"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"条件"}),"：事件具有地点"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),"：Navigate to destination"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"导航到下一个约会的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Navigate to next appointment"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: calendar"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: calendar.personal"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event: start"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      offset: "-0:30:0"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: template"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: \"{{ trigger.calendar_event.location | default('', true) != '' }}\""})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: tesla_fleet.navigate_to_destination"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        destination: "{{ trigger.calendar_event.location }}"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化离开工作地点时导航回家",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化离开工作地点时导航回家",children:"#"}),"自动化：离开工作地点时导航回家"]}),`
`,(0,n.jsx)(s.p,{children:"当您离开工作地点区域时，将您的家庭位置发送到汽车。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：Zone：您离开工作地点区域"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),"：Navigate to coordinates"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"下班时导航回家的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Navigate home when leaving work"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zone"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.alex"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      zone: zone.work"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event: leave"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: tesla_fleet.navigate_to_coordinates"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        gps:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          latitude: \"{{ state_attr('zone.home', 'latitude') }}\""})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          longitude: \"{{ state_attr('zone.home', 'longitude') }}\""})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"车辆休眠",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆休眠",children:"#"}),"车辆休眠"]}),`
`,(0,n.jsxs)(s.p,{children:["持续的 API 轮询 会阻止大多数 2021 年之前制造的 Model S 和 Model X 车辆进入休眠状态。该 集成 集成会在无活动后自动停止 轮询 这些车辆 15 分钟。您可以调用 ",(0,n.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作 动作来强制 轮询，这会重置计时器。"]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
上述范围之外制造的车辆不存在无法休眠的问题。`})}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"在-tesla-developer-dashboard-中选择-next-后无法继续",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-tesla-developer-dashboard-中选择-next-后无法继续",children:"#"}),"在 Tesla Developer Dashboard 中选择 ",(0,n.jsx)(s.strong,{children:"Next"})," 后无法继续"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,n.jsxs)(s.p,{children:["在 Tesla Developer Dashboard 中配置 ",(0,n.jsx)(s.strong,{children:"Client Details"})," 时，选择 ",(0,n.jsx)(s.strong,{children:"Next"})," 无法进入下一步，且未显示任何验证错误。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["Tesla 可能会拒绝某些源域名而不显示验证错误。据观察，",(0,n.jsx)(s.code,{children:"ddns.net"})," 主机名会被拒绝。如果您的源 URL 使用 ",(0,n.jsx)(s.code,{children:"ddns.net"}),"，请使用不以 ",(0,n.jsx)(s.code,{children:"ddns.net"})," 结尾的其他主机名，或使用外部托管服务，例如 ",(0,n.jsx)(s.a,{href:"https://fleetkey.net",rel:"noopener noreferrer",target:"_blank",children:"FleetKey"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设置错误"}),"：验证您的公钥可在正确的 URL 访问，并且您已完成与 Tesla 的所有注册步骤"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"命令失败"}),"：确保 Home Assistant 配置目录中存在 ",(0,n.jsx)(s.code,{children:"tesla_fleet.key"}),"，并通过 ",(0,n.jsx)(s.code,{children:"https://tesla.com/_ak/YOUR_DOMAIN"})," 将您的公钥添加到车辆"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"集成 集成停止工作"}),"：在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," > ",(0,n.jsx)(s.strong,{children:"Tesla Fleet"})," 中使用重新配置选项"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Access to this resource is not authorized"}),"：检查您的 ",(0,n.jsx)(s.a,{href:"https://developer.tesla.com/dashboard",rel:"noopener noreferrer",target:"_blank",children:"Tesla Developer Dashboard"}),"，确保您没有超出使用限额，并在需要时添加计费信息。在某些国家/地区，",(0,n.jsx)(s.em,{children:"Fart"}),"（远程车载音箱）命令因其使用属于违法行为也会抛出此错误。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的凭据出现错误，您可以在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/application_credentials/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/application_credentials.svg",alt:"Open Application Credentials in your Home Assistant instance."})})," 用户界面中删除它们。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["移除该 集成 集成不会删除您的 Tesla 开发者应用——如果不再需要，您可以从 ",(0,n.jsx)(s.a,{href:"https://developer.tesla.com/dashboard",rel:"noopener noreferrer",target:"_blank",children:"Tesla Developer Dashboard"})," 手动将其移除。"]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftesla_fleet.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"tesla-开发者应用",text:"Tesla 开发者应用",depth:2},{id:"配置",text:"配置",depth:2},{id:"使用-nginx-附加组件托管可选",text:"使用 NGINX 附加组件托管（可选）",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"命令签名",text:"命令签名",depth:2},{id:"生成您自己的密钥对",text:"生成您自己的密钥对",depth:2},{id:"实体",text:"实体",depth:2},{id:"车辆",text:"车辆",depth:3},{id:"能源站点",text:"能源站点",depth:3},{id:"壁挂式充电连接器",text:"壁挂式充电连接器",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"tesla-fleet-自动化示例",text:"Tesla Fleet 自动化示例",depth:2},{id:"自动化导航到您的下一个约会",text:"自动化：导航到您的下一个约会",depth:3},{id:"自动化离开工作地点时导航回家",text:"自动化：离开工作地点时导航回家",depth:3},{id:"车辆休眠",text:"车辆休眠",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"在-tesla-developer-dashboard-中选择-next-后无法继续",text:"在 Tesla Developer Dashboard 中选择 **Next** 后无法继续",depth:3},{id:"症状",text:"症状",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Tesla Fleet",headingTitle:"Tesla Fleet",frontmatter:{title:"Tesla Fleet",ha_release:2024.8,ha_domain:"tesla_fleet",ha_integration_type:"hub",ha_category:["Cars & EVs","Solar & batteries"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@Bre77"],ha_platforms:["binary_sensor","button","climate","cover","device_tracker","diagnostics","lock","media_player","number","select","sensor","switch","update"],description:"在 Home Assistant 中集成 Tesla Fleet API 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Tesla Fleet API 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);