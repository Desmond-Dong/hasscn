"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["v2x"],{M2O(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"growatt",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#growatt",children:"#"}),"Growatt"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Growatt"})," 集成 让您能够从 Growatt 逆变器获取数据，并控制某些逆变器设置。"]}),`
`,(0,n.jsx)(e.p,{children:"配置完成后，该集成会连接到您的 Growatt 账户，并为您的电站和逆变器创建实体（entity），让您可以在 Home Assistant 中监控能源产量并控制设置。您可以在设置过程中选择多个区域服务器端点，以确保您的账户所在位置获得最佳连接。"}),`
`,(0,n.jsx)(e.p,{children:"如果您的 Growatt 账户中注册了多个电站，您可以在设置过程中选择要集成哪一个。"}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一个 Growatt 系统和账户"}),`
`,(0,n.jsx)(e.li,{children:"您 Growatt 账户的登录凭据（用户名和密码）或 API 令牌"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Growatt hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=growatt_server",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=growatt_server",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Growatt"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"在设置过程中，系统会要求您提供以下参数："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Server"})}),"：选择与您的 Growatt 账户所在位置相匹配的服务器区域。可用选项请参见下方的",(0,n.jsx)(e.strong,{children:"服务器区域"}),"部分。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Username"})}),"：您的 Growatt 账户用户名（通常是您的电子邮件地址）。使用用户名和密码身份验证时必填。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Password"})}),"：您的 Growatt 账户密码。使用用户名和密码身份验证时必填。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"API token"})}),"：用于身份验证的 Growatt API 令牌。使用 API 令牌身份验证时必填。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Plant"})}),"：如果您的 Growatt 账户中注册了多个电站，请选择要集成的电站。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"服务器区域",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务器区域",children:"#"}),"服务器区域"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Server"})," 参数提供以下选项："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"North America（北美）"}),"：适用于在美国或加拿大注册的账户。使用 ",(0,n.jsx)(e.code,{children:"https://openapi-us.growatt.com/"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Australia/New Zealand（澳大利亚/新西兰）"}),"：适用于在澳大利亚或新西兰注册的账户。使用 ",(0,n.jsx)(e.code,{children:"https://openapi-au.growatt.com/"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"China（中国）"}),"：适用于在中国注册的账户。使用 ",(0,n.jsx)(e.code,{children:"https://openapi-cn.growatt.com/"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Other regions（其他区域）"}),"：适用于除上述地区之外全球所有位置的默认选项。使用 ",(0,n.jsx)(e.code,{children:"https://openapi.growatt.com/"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"SMTEN server（SMTEN 服务器）"}),"：适用于 SMTEN 品牌系统。使用 ",(0,n.jsx)(e.code,{children:"http://server.smten.com/"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Era server (Atess Power)（Era 服务器）"}),"：适用于 Atess Power 系统。使用 ",(0,n.jsx)(e.code,{children:"http://ess-server.atesspower.com/"})]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"为您的账户所在位置选择正确的服务器区域可以提高数据收集的可靠性和性能。"}),`
`,(0,n.jsxs)(e.h2,{id:"身份验证",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证",children:"#"}),"身份验证"]}),`
`,(0,n.jsx)(e.p,{children:"该集成支持两种身份验证方法："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"用户名和密码"}),"：使用您的 Growatt 账户凭据进行身份验证。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"API 令牌"}),"：使用 API 令牌进行身份验证。这是 Growatt 官方支持的方法，提供更好的安全性、更多功能和更高的稳定性。目前并非所有逆变器型号都受支持——请查看下方的",(0,n.jsx)(e.strong,{children:"兼容性"}),"部分以确认您的逆变器是否受支持。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"获取-api-令牌",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取-api-令牌",children:"#"}),"获取 API 令牌"]}),`
`,(0,n.jsx)(e.p,{children:"您可以通过网页界面或 ShinePhone 移动应用生成 API 令牌。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"通过网页界面生成 API 令牌"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.a,{href:"https://server.growatt.com/",rel:"noopener noreferrer",target:"_blank",children:"Growatt 服务器"}),"上登录您的 Growatt 账户。"]}),`
`,(0,n.jsxs)(e.li,{children:["导航至 ",(0,n.jsx)(e.strong,{children:"Settings"})," > ",(0,n.jsx)(e.strong,{children:"Account Management"})," > ",(0,n.jsx)(e.strong,{children:"API Key"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Generate"})," 或 ",(0,n.jsx)(e.strong,{children:"Retrieve"})," 以获取您的 API 令牌。"]}),`
`,(0,n.jsx)(e.li,{children:"复制该令牌，并在 Home Assistant 的集成设置中使用它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"通过 ShinePhone 移动应用生成 API 令牌"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["从 ",(0,n.jsx)(e.a,{href:"https://apps.apple.com/us/app/shinephone/id1500039308",rel:"noopener noreferrer",target:"_blank",children:"App Store (iOS)"})," 或 ",(0,n.jsx)(e.a,{href:"https://play.google.com/store/apps/details?id=com.growatt.shinephone",rel:"noopener noreferrer",target:"_blank",children:"Google Play Store (Android)"})," 下载并安装 ",(0,n.jsx)(e.strong,{children:"ShinePhone"})," 应用。"]}),`
`,(0,n.jsx)(e.li,{children:"使用您的账户管理员用户名登录（访客账户无法生成 API 令牌）。"}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.strong,{children:"Me"})," 标签页。"]}),`
`,(0,n.jsx)(e.li,{children:"选择您的用户名。"}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"API Token"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Reopen"})," 以生成新的 API 令牌。"]}),`
`,(0,n.jsx)(e.li,{children:"复制该令牌，并在 Home Assistant 的集成设置中使用它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"兼容性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#兼容性",children:"#"}),"兼容性"]}),`
`,(0,n.jsxs)(e.h4,{id:"经典-api",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#经典-api",children:"#"}),"经典 API"]}),`
`,(0,n.jsx)(e.p,{children:"使用用户名和密码身份验证时，Growatt 集成使用与 ShinePhone 应用相同的 API。因此，如果您的逆变器可以通过 ShinePhone 应用进行控制，Growatt 集成也可以访问相同的数据。"}),`
`,(0,n.jsxs)(e.h4,{id:"api-令牌",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-令牌",children:"#"}),"API 令牌"]}),`
`,(0,n.jsxs)(e.p,{children:["目前以下逆变器支持使用 API 令牌进行身份验证。若要使集成支持更多型号，这些型号必须首先被 ",(0,n.jsx)(e.a,{href:"https://github.com/indykoning/PyPi_GrowattServer",rel:"noopener noreferrer",target:"_blank",children:"Growatt Python 库"}),"支持。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"MIC 600-3300TL-X 系列"}),"：600TL-X、750TL-X、800TL-X、1000TL-X、1500TL-X、2000TL-X、3000TL-X、3300TL-X"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"MIN 2500-6000TL-X 系列"}),"：2500TL-X、3000TL-X、3600TL-X、4200TL-X、4600TL-X、5000TL-X、6000TL-X"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"MIN 2500-6000TL-XE 系列"}),"：2500TL-XE、3000TL-XE、3600TL-XE、4200TL-XE、4600TL-XE、5000TL-XE、6000TL-XE"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"MIN 2500-6000TL-XH 系列"}),"：2500TL-XH、3600TL-XH、4200TL-XH、4600TL-XH、5000TL-XH、6000TL-XH"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"MIN 2500-6000TL-XA 系列"}),"：2500TL-XA、3000TL-XA、3600TL-XA、4200TL-XA、4600TL-XA、5000TL-XA"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"MIN 3000-7600TL-XH US 系列"}),"：3000TL-XH US、3800TL-XH US、5000TL-XH US、6000TL-XH US、7600TL-XH US、8200TL-XH US、9000TL-XH US、10000TL-XH US、11400TL-XH US"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"MOD 3-10KTL3-XH 系列"}),"：3000TL3-XH、4000TL3-XH、5000TL3-XH、6000TL3-XH、7000TL3-XH、8000TL3-XH、9000TL3-XH、10KTL3-XH"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"MID 11-30KTL3-XH 系列"}),"：11KTL3-XH、12KTL3-XH、13KTL3-XH、15KTL3-XH、17KTL3-XH、20KTL3-XH、25KTL3-XH、30KTL3-XH"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SPH 3000-6000 系列"}),"：SPH 3000、SPH 3600、SPH 4000、SPH 4600、SPH 5000、SPH 6000"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SPH 3000-6000TL BL-UP 系列"}),"：SPH 3000 TL3 BL-UP、SPH 3600 TL3 BL-UP、SPH 4000 TL3 BL-UP、SPH 4600 TL3 BL-UP、SPH 5000 TL3 BL-UP、SPH 6000 TL3 BL-UP"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SPH 10000TL-X 系列"}),"：SPH 10000TL-X"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SPH 4000-10000TL3 BH 系列"}),"：SPH 4000TL3 BH、SPH 5000TL3 BH、SPH 6000TL3 BH、SPH 7000TL3 BH、SPH 8000TL3 BH、SPH 10000TL3 BH"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SPH 4000-10000TL3 BH-UP 系列"}),"：SPH 4000TL3 BH-UP、SPH 5000TL3 BH-UP、SPH 6000TL3 BH-UP、SPH 7000TL3 BH-UP、SPH 8000TL3 BH-UP、SPH 10000TL3 BH-UP"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SPH 3000-6000TL BL-US 系列"}),"：SPH 3000TL BL-US、SPH 4000TL BL-US、SPH 5000TL BL-US、SPH 6000TL BL-US"]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.h3,{id:"用户名密码身份验证的速率限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户名密码身份验证的速率限制",children:"#"}),"用户名/密码身份验证的速率限制"]}),`
`,(0,n.jsx)(e.p,{children:"经典 API（用户名/密码身份验证）有严格的速率限制，如果超出这些限制，您的账户可能会被锁定长达 24 小时。为避免此问题，请使用以下选项之一："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"选项 1：您的逆变器支持 API 令牌"}),"：改用令牌身份验证，因为它使用的是没有此限制的 Growatt 官方 V1 API。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"选项 2：您的逆变器不支持 API 令牌"}),"：避免所有不必要的集成重新加载，因为重新加载会触发通过 Growatt 经典 API 的重新登录。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"逆变器控制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逆变器控制",children:"#"}),"逆变器控制"]}),`
`,(0,n.jsx)(e.p,{children:"使用 API 令牌身份验证时，该集成提供额外的控制实体："}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(e.p,{children:`
这些控制会直接修改您逆变器的运行设置。只有在您了解这些设置对系统的影响时才更改这些值。不正确的设置可能会损坏您的电池、降低系统效率或使保修失效。使用风险自负。`})}),`
`,(0,n.jsxs)(e.h3,{id:"数字number",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（number）"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Charge power（充电功率）"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：以百分比设置充电功率（0-100%）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Charge stop SOC（充电停止 SOC）"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：设置应停止充电的荷电状态（0-100%）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Discharge power（放电功率）"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：以百分比设置放电功率（0-100%）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Discharge stop SOC（放电停止 SOC）"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：设置应停止放电的荷电状态百分比（0-100%）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"开关switch",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（switch）"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"AC charge（交流充电）"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：启用或禁用交流充电"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(e.h3,{id:"低谷时段充电计划",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#低谷时段充电计划",children:"#"}),"低谷时段充电计划"]}),`
`,(0,n.jsx)(e.p,{children:"在电价便宜的时段（例如午夜至早上 6 点）为电池充电："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" growatt_server.update_time_segment"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "YOUR_MIN_DEVICE_ID"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  segment_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  batt_mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "battery_first"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  start_time"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "00:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  end_time"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "06:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  enabled"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
请记住同时设置 `,(0,n.jsx)(e.strong,{children:"Charge power"})," 数字实体（0-100%），以控制该时间段内的充电功率。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"高峰时段输出计划",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高峰时段输出计划",children:"#"}),"高峰时段输出计划"]}),`
`,(0,n.jsx)(e.p,{children:"在电价昂贵的时段（例如下午 4 点至晚上 8 点）将电池电力输出至电网："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" growatt_server.update_time_segment"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "YOUR_MIN_DEVICE_ID"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  segment_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  batt_mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "grid_first"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  start_time"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "16:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  end_time"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "20:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  enabled"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
请记住同时设置 `,(0,n.jsx)(e.strong,{children:"Discharge power"})," 数字实体（0-100%），以控制该时间段内的放电功率。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"白天家庭优先计划",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#白天家庭优先计划",children:"#"}),"白天家庭优先计划"]}),`
`,(0,n.jsx)(e.p,{children:"在典型使用时段（例如早上 6 点至晚上 10 点）优先满足家庭用电："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" growatt_server.update_time_segment"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "YOUR_MIN_DEVICE_ID"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  segment_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  batt_mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "load_first"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  start_time"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "06:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  end_time"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  enabled"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"读取当前-tou-配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#读取当前-tou-配置",children:"#"}),"读取当前 TOU 配置"]}),`
`,(0,n.jsx)(e.p,{children:"检查您当前的时间段设置："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" growatt_server.read_time_segments"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "YOUR_MIN_DEVICE_ID"'})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"写入-sph-交流充电时间",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#写入-sph-交流充电时间",children:"#"}),"写入 SPH 交流充电时间"]}),`
`,(0,n.jsx)(e.p,{children:"在 SPH 逆变器上配置充电行为和两个充电时段："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" growatt_server.write_ac_charge_times"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "YOUR_SPH_DEVICE_ID"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  charge_power"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  charge_stop_soc"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 95"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  mains_enabled"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  period_1_start"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "00:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  period_1_end"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "06:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  period_1_enabled"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  period_2_start"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "12:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  period_2_end"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "14:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  period_2_enabled"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"读取-sph-交流放电时间",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#读取-sph-交流放电时间",children:"#"}),"读取 SPH 交流放电时间"]}),`
`,(0,n.jsx)(e.p,{children:"从 SPH 逆变器读取当前的放电时段："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" growatt_server.read_ac_discharge_times"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "YOUR_SPH_DEVICE_ID"'})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Growatt"})," 集成每 5 分钟从 Growatt 云端轮询一次数据。"]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.h3,{id:"api-令牌身份验证显示-no-plant-found-错误",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-令牌身份验证显示-no-plant-found-错误",children:"#"}),'API 令牌身份验证显示 "No plant found" 错误']}),`
`,(0,n.jsx)(e.p,{children:'如果您在使用 API 令牌身份验证时收到 "No plant found" 错误，但用户名/密码身份验证工作正常，则问题通常与 API 令牌的创建方式有关。'}),`
`,(0,n.jsx)(e.p,{children:"有用户报告通过网页界面生成的 API 令牌无法正常工作，而在 ShinePhone 移动应用中生成的令牌则工作正常。"}),`
`,(0,n.jsx)(e.p,{children:"请尝试以下步骤："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["改用 ",(0,n.jsx)(e.strong,{children:"ShinePhone 移动应用"}),"（而非网页界面）生成新的 API 令牌。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant 中重新配置 Growatt 集成以使用新的 API 令牌。有关通过移动应用生成和使用令牌的详细说明，请参见上方的",(0,n.jsx)(e.strong,{children:"获取 API 令牌"}),"部分。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"账户被锁定或身份验证失败",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#账户被锁定或身份验证失败",children:"#"}),"账户被锁定或身份验证失败"]}),`
`,(0,n.jsx)(e.p,{children:"如果您遇到身份验证失败或账户被锁定的情况："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"接受新的条款和条件"}),"：打开 ShinePhone 移动应用并使用您的 Growatt 账户登录。在集成能够成功访问您的账户之前，您可能需要接受更新后的条款和条件。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"因速率限制导致账户被锁定"}),"：如果您使用的是用户名/密码身份验证，且您的账户因速率限制而被锁定："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"等待锁定时间结束（最长 24 小时）。"}),`
`,(0,n.jsx)(e.li,{children:"如果您的逆变器受支持，请考虑改用 API 令牌身份验证。"}),`
`,(0,n.jsx)(e.li,{children:"避免频繁重新加载集成，因为这可能触发速率限制。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"在 Home Assistant 重启期间防止账户被锁定"}),"："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果您经常遇到账户锁定，请在重启 Home Assistant 之前暂时禁用该集成。"}),`
`,(0,n.jsxs)(e.li,{children:["禁用方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 Growatt 集成，点击三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(e.strong,{children:"Disable"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"在 Home Assistant 完全重启后再重新启用。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"启用调试日志",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用调试日志",children:"#"}),"启用调试日志"]}),`
`,(0,n.jsx)(e.p,{children:"为帮助诊断问题，请启用调试日志："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["将以下内容添加到您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.growatt_server"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"重启 Home Assistant。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"尝试设置或重新加载该集成。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})})," 下查看日志。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["有关调试日志的更多信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志和诊断"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"报告问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,n.jsx)(e.p,{children:"如果您遇到无法通过上述故障排除步骤解决的集成问题："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["为该集成启用",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 中重新加载该集成：选择 ",(0,n.jsx)(e.strong,{children:"Growatt"}),"，打开三个点菜单 [mdi:dots-vertical]，然后选择 ",(0,n.jsx)(e.strong,{children:"Reload"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"等待问题出现，或尝试重现该问题。"}),`
`,(0,n.jsxs)(e.li,{children:["从 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})})," 下载日志。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果可能，还请下载该集成的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断"}),"数据。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 GitHub 上",(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"报告该问题"}),`，内容包括：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"调试日志"}),`
`,(0,n.jsx)(e.li,{children:"诊断数据"}),`
`,(0,n.jsx)(e.li,{children:"您的逆变器型号"}),`
`,(0,n.jsx)(e.li,{children:"截图"}),`
`,(0,n.jsx)(e.li,{children:"对问题的清晰描述"}),`
`,(0,n.jsx)(e.li,{children:"重现该问题的步骤"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"提供调试日志将有助于更快地解决您的问题。"}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgrowatt_server.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"服务器区域",text:"服务器区域",depth:3},{id:"身份验证",text:"身份验证",depth:2},{id:"获取-api-令牌",text:"获取 API 令牌",depth:3},{id:"兼容性",text:"兼容性",depth:3},{id:"经典-api",text:"经典 API",depth:4},{id:"api-令牌",text:"API 令牌",depth:4},{id:"已知限制",text:"已知限制",depth:2},{id:"用户名密码身份验证的速率限制",text:"用户名/密码身份验证的速率限制",depth:3},{id:"逆变器控制",text:"逆变器控制",depth:2},{id:"数字number",text:"数字（number）",depth:3},{id:"开关switch",text:"开关（switch）",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"低谷时段充电计划",text:"低谷时段充电计划",depth:3},{id:"高峰时段输出计划",text:"高峰时段输出计划",depth:3},{id:"白天家庭优先计划",text:"白天家庭优先计划",depth:3},{id:"读取当前-tou-配置",text:"读取当前 TOU 配置",depth:3},{id:"写入-sph-交流充电时间",text:"写入 SPH 交流充电时间",depth:3},{id:"读取-sph-交流放电时间",text:"读取 SPH 交流放电时间",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"api-令牌身份验证显示-no-plant-found-错误",text:'API 令牌身份验证显示 "No plant found" 错误',depth:3},{id:"账户被锁定或身份验证失败",text:"账户被锁定或身份验证失败",depth:3},{id:"启用调试日志",text:"启用调试日志",depth:3},{id:"报告问题",text:"报告问题",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Growatt",headingTitle:"Growatt",frontmatter:{title:"Growatt",ha_release:.99,ha_domain:"growatt_server",ha_integration_type:"hub",ha_category:["Solar & batteries"],ha_iot_class:"Cloud Polling",ha_quality_scale:"gold",ha_config_flow:!0,ha_codeowners:["@johanzander"],ha_platforms:["diagnostics","number","sensor","switch"],description:"如何在 Home Assistant 中集成 Growatt 服务器太阳能逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Growatt 服务器太阳能逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);