"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7p5"],{BvP(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),a=n.r("A");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Z-Wave"})," 集成 允许您通过 ",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS"})," 驱动程序从 Home Assistant 控制 Z-Wave 网络。"]}),`
`,(0,i.jsxs)(s.p,{children:["本页面介绍 ",(0,i.jsx)(s.strong,{children:"Z-Wave"})," 集成。要了解更多关于 Z-Wave 的信息，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/z-wave/index.html",children:"Z-Wave"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"入门指南",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#入门指南",children:"#"}),"入门指南"]}),`
`,(0,i.jsx)(s.p,{children:"本节介绍如何搭建 Z-Wave 网络，以及如何将 Z-Wave 终端设备添加到该网络。"}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 中的 Z-Wave 网络包括以下元素："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["一个 Z-Wave 适配器（例如 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/connect/zwa-2",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect ZWA-2"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:["一个 Z-Wave 服务器（例如 ",(0,i.jsx)(s.strong,{children:"Z-Wave JS"})," 应用（以前称为附加组件））"]}),`
`,(0,i.jsx)(s.li,{children:"本 Z-Wave 集成"}),`
`,(0,i.jsx)(s.li,{children:"Z-Wave 终端设备"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"使用-z-wave-js-应用搭建-z-wave-服务器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-z-wave-js-应用搭建-z-wave-服务器",children:"#"}),"使用 Z-Wave JS 应用搭建 Z-Wave 服务器"]}),`
`,(0,i.jsxs)(s.p,{children:["本节介绍如何在 Home Assistant 中使用 ",(0,i.jsx)(s.strong,{children:"Z-Wave JS"})," 应用搭建 Z-Wave 服务器。"]}),`
`,(0,i.jsxs)(s.p,{children:["有关搭建 Z-Wave 服务器的其他方式，请参阅",(0,i.jsx)(s.a,{href:"#setting-up-a-z-wave-server-without-using-the-z-wave-js-app",children:"不使用 Z-Wave JS 应用搭建 Z-Wave 服务器"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["搭建好 Z-Wave 服务器后，您可以",(0,i.jsx)(s.a,{href:"#adding-a-new-device-to-the-z-wave-network",children:"向网络添加设备"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["一个",(0,i.jsx)(s.a,{href:"/home-assistant/docs/z-wave/controllers/index.html",children:"受支持的 Z-Wave 适配器"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["第一次使用？如需推荐，请参阅",(0,i.jsx)(s.a,{href:"#which-z-wave-adapter-should-i-buy",children:"购买建议部分"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"搭建-z-wave-服务器的步骤",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#搭建-z-wave-服务器的步骤",children:"#"}),"搭建 Z-Wave 服务器的步骤"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"打开 Home Assistant 用户界面。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"将 Z-Wave 适配器插入运行 Home Assistant 的设备。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"大多数情况下，您的适配器会被自动识别。"}),`
`,(0,i.jsxs)(s.li,{children:["在对话框中，选择",(0,i.jsx)(s.strong,{children:"推荐安装"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"这将在 Home Assistant 服务器上安装 Z-Wave JS 应用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["将设备添加到某个区域，然后选择",(0,i.jsx)(s.strong,{children:"完成"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["故障排除：如果您的适配器未被识别，请按照",(0,i.jsx)(s.a,{href:"#my-z-wave-adapter-isnt-recognized-automatically-during-setup",children:"这些步骤"}),"操作。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"等待安装完成。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"根据您的 Home Assistant 版本，系统可能会提示您输入网络安全密钥。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果您是第一次使用 Z-Wave，请将所有字段留空并选择",(0,i.jsx)(s.strong,{children:"提交"}),"。系统会为您生成网络安全密钥。"]}),`
`,(0,i.jsx)(s.li,{children:"如果此 Z-Wave 适配器已经与安全设备配对过，您需要输入之前使用的网络密钥作为 S0 网络密钥。S2 安全密钥会自动为您生成。"}),`
`,(0,i.jsx)(s.li,{children:"请务必将这些密钥的备份保存在安全的地方，以防您需要将 Z-Wave 适配器移至其他设备。请将它们复制并粘贴到安全的地方。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"等待 Z-Wave JS 应用启动。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["安装完成后，将显示 Z-Wave 适配器的",(0,i.jsx)(s.strong,{children:"设备信息"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您已成功安装 Z-Wave 集成和 Z-Wave JS 应用。"}),`
`,(0,i.jsxs)(s.li,{children:["您现在可以",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/zwave_js/index.html#adding-a-new-device-to-the-z-wave-network",children:"向 Z-Wave 网络添加设备"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(a.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
虽然您的 Z-Wave 网状网络会永久存储在适配器上，但额外的元数据不会。当 Z-Wave 集成首次启动时，它会对整个 Z-Wave 网络进行询问（interview）。根据与 Z-Wave 适配器配对的设备数量，这可能需要一段时间。您可以通过手动唤醒电池供电的设备来加快此过程。大多数情况下，这需要按下这些设备上的按钮（请参阅其说明书）。无需将设备从网状网络中移除再重新添加。`})}),`
`,(0,i.jsxs)(s.h3,{id:"向-z-wave-网络添加新设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-z-wave-网络添加新设备",children:"#"}),"向 Z-Wave 网络添加新设备"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_zwave_js/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_zwave_js.svg",alt:"Open 设置 > 连接 > Z-Wave in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"添加设备"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Z-Wave 适配器现在处于包含（inclusion）模式。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`检查您的设备是否支持 SmartStart：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在包装上查找 SmartStart 标签。"}),`
`,(0,i.jsx)(s.li,{children:"找到二维码。它可能在包装上或设备本身上。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`根据您的设备是否支持 SmartStart，按照选项 1 或选项 2 中的步骤操作：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"选项 1：您的设备支持 SmartStart"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保设备已关闭。"}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"扫描二维码"}),`并扫描设备上的二维码。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["故障排除：如果扫描不起作用（例如由于缺少 HTTPS），请从其他二维码读取器将二维码内容以文本形式粘贴，然后选择",(0,i.jsx)(s.strong,{children:"提交"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`如果设备支持 Z-Wave Long Range，系统会提示您选择网络类型。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Long Range"}),"：如果设备距离其他设备较远，或该位置过去曾出现连接问题。这也有助于延长电池寿命。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Mesh"}),"：如果您已有网状网络。添加它可以增强该网络的覆盖范围和可靠性。"]}),`
`,(0,i.jsx)(s.li,{children:"您随时可以移除设备并重新配对，以切换到另一种网络类型。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`打开设备并将其设置为包含模式。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果设备已经开启，您可能需要将其断电重启。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"选项 2：您的设备不支持 SmartStart"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"将设备设置为包含模式。请参阅设备说明书了解具体操作方法。"}),`
`,(0,i.jsxs)(s.li,{children:["如果您的设备使用 S2 安全方式包含，系统可能会提示您输入随设备提供的 PIN 码。通常，此 PIN 码随文档提供，_并且_也印在设备本身上。有关安全包含的更多信息，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/z-wave/index.html#z-wave-security",children:"此部分"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"用户界面应确认设备已添加。稍等片刻（几秒到几分钟）后，实体也应会被创建。"}),`
`,(0,i.jsxs)(s.li,{children:[`故障排除：如果适配器无法添加/找到您的设备，请取消包含过程。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在某些情况下，先",(0,i.jsx)(s.a,{href:"#removing-a-device-from-a-foreign-z-wave-network",children:"移除"}),"设备（排除，exclusion）再添加可能会有帮助，即使该设备尚未添加到此 Z-Wave 网络。"]}),`
`,(0,i.jsx)(s.li,{children:"另一种方法是将设备恢复出厂设置。请参阅设备说明书了解具体操作方法。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"重要提示："})}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"不要为了包含设备而移动 Z-Wave 适配器。"})," 移动适配器已无必要，并且会导致路由损坏。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"不要从 Z-Wave 适配器本身发起设备包含。"})," 这已不再受支持。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"从当前-z-wave-网络中移除设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从当前-z-wave-网络中移除设备",children:"#"}),"从当前 Z-Wave 网络中移除设备"]}),`
`,(0,i.jsx)(s.p,{children:"在将设备与其他适配器一起使用之前，或者当您不再使用该设备时，请执行此操作。这会将设备从存储在适配器上的 Z-Wave 网络中移除。同时也会将该设备及其所有实体从 Home Assistant 中移除。如果设备仍与适配器配对，则无法将其加入新网络。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Z-Wave"}),` 集成。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"然后，选择您要移除的设备。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"设备信息"}),"下，选择三点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"这会打开一个包含移除设备选项的对话框。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"移除正常工作的设备"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Z-Wave 适配器现在处于排除（exclusion）模式。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"将您要移除的设备设置为排除模式。请参阅其说明书了解具体操作方法。"}),`
`,(0,i.jsx)(s.li,{children:"用户界面应确认设备已移除，该设备及实体将从 Home Assistant 中移除。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"从外部-z-wave-网络中移除设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从外部-z-wave-网络中移除设备",children:"#"}),"从外部 Z-Wave 网络中移除设备"]}),`
`,(0,i.jsx)(s.p,{children:"当您有一个仍与适配器配对的设备，但已无法访问该适配器时，请执行此操作。如果设备未从该适配器中排除，则无法将其加入新网络。此过程会将设备从之前适配器的网络中移除，使您可以将其与新适配器配对。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_zwave_js/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_zwave_js.svg",alt:"Open 设置 > 连接 > Z-Wave in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"选项"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"移除外部设备"}),"旁边，选择",(0,i.jsx)(s.strong,{children:"移除"})," > ",(0,i.jsx)(s.strong,{children:"开始排除"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"将您要移除的设备设置为排除模式。请参阅其说明书了解具体操作方法。"}),`
`,(0,i.jsx)(s.li,{children:"用户界面应确认设备已移除，该设备及实体将从 Home Assistant 中移除。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"使用连接到-esphome-设备的-z-wave-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用连接到-esphome-设备的-z-wave-适配器",children:"#"}),"使用连接到 ESPHome 设备的 Z-Wave 适配器"]}),`
`,(0,i.jsxs)(s.p,{children:["您的 Z-Wave 适配器不必插在 Home Assistant 服务器上。它也可以连接到运行 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 的基于 ESP32 的设备，该设备会通过网络将 Z-Wave 流量传递给 Home Assistant。关于可用的设备，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/z-wave/index.html#placing-your-adapter-elsewhere-in-your-home",children:"将适配器放置在家中的其他位置"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"home-assistant-如何发现连接到-esphome-设备的适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-如何发现连接到-esphome-设备的适配器",children:"#"}),"Home Assistant 如何发现连接到 ESPHome 设备的适配器"]}),`
`,(0,i.jsx)(s.p,{children:"两个集成协同工作来发现适配器："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome 集成"}),"在您的网络上找到 ESPHome 设备。"]}),`
`,(0,i.jsx)(s.li,{children:"在您添加 ESPHome 设备后，它会告知 Home Assistant 有一个 Z-Wave 适配器连接到它。"}),`
`,(0,i.jsxs)(s.li,{children:["然后，Z-Wave 集成会将该适配器显示为已发现的设备。其名称格式为 ",(0,i.jsx)(s.strong,{children:"Network"})," ",(0,i.jsx)(s.em,{children:"home ID"})," ",(0,i.jsx)(s.strong,{children:"via"})," ",(0,i.jsx)(s.em,{children:"ESPHome 设备名称"})," ",(0,i.jsx)(s.strong,{children:"(ESPHome)"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`Home Assistant Operating System。Z-Wave 集成只有在能够管理 Z-Wave JS 应用的情况下才能设置适配器。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在其他安装类型上，将您自己的 ",(0,i.jsx)(s.a,{href:"#setting-up-a-z-wave-server-without-using-the-z-wave-js-app",children:"Z-Wave JS 服务器"}),"连接到 ",(0,i.jsx)(s.code,{children:"esphome://"})," 加上 ESPHome 设备的 IP 地址。例如：",(0,i.jsx)(s.code,{children:"esphome://192.168.1.50"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果 ESPHome 设备使用 API 加密，请添加 ",(0,i.jsx)(s.code,{children:"?key="})," 加上其 URL 编码的加密密钥。例如：",(0,i.jsx)(s.code,{children:"esphome://192.168.1.50?key=YOUR_ENCRYPTION_KEY"}),"。详情请参阅 ",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/zwave-js/#/usage/esphome-connection",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 文档"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["一台运行 ESPHome 并带有 ",(0,i.jsx)(s.a,{href:"https://esphome.io/components/zwave_proxy/",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave 代理"}),`组件的基于 ESP32 的设备。必须连接一个 Z-Wave 适配器。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["例如，插入 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/connect/aux-2/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect AUX-2"})," 的 Home Assistant Connect ZWA-2，或运行 Portable Z-Wave 的 Connect ZWA-2。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`如果您已经在使用 Z-Wave，您的 Z-Wave 网络必须运行在 Z-Wave JS 应用上。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果您使用 Z-Wave JS UI，请先",(0,i.jsx)(s.a,{href:"#migrating-from-z-wave-js-ui-to-the-z-wave-js-app",children:"迁移到 Z-Wave JS 应用"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果适配器上已有 Z-Wave 网络，请在更改适配器的连接方式之前",(0,i.jsx)(s.a,{href:"#backing-up-your-z-wave-network",children:"备份您的 Z-Wave 网络"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"设置连接到-esphome-设备的-z-wave-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置连接到-esphome-设备的-z-wave-适配器",children:"#"}),"设置连接到 ESPHome 设备的 Z-Wave 适配器"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"已发现"}),"下，找到 ESPHome 设备并选择",(0,i.jsx)(s.strong,{children:"添加"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"例如：您的 Connect ZWA-2 所插入的 Home Assistant Connect AUX-2，或运行 Portable Z-Wave 的 Connect ZWA-2。"}),`
`,(0,i.jsx)(s.li,{children:"按照屏幕上的步骤将该设备添加到 ESPHome 集成。"}),`
`,(0,i.jsx)(s.li,{children:"如果您已经添加了 ESPHome 设备，请跳过此步骤。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`继续 Z-Wave 适配器的设置：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果适配器已属于某个 Z-Wave 网络，则在添加 ESPHome 设备后会立即打开 Z-Wave 设置。"}),`
`,(0,i.jsxs)(s.li,{children:["否则，或者如果您关闭了该对话框，请等待 Z-Wave 适配器出现在",(0,i.jsx)(s.strong,{children:"已发现"}),"下，然后选择",(0,i.jsx)(s.strong,{children:"添加"}),"。其名称以 ",(0,i.jsx)(s.strong,{children:"(ESPHome)"})," 结尾。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`按照符合您情况的步骤操作：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果您尚未使用 Z-Wave，请选择",(0,i.jsx)(s.strong,{children:"推荐安装"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["然后按照",(0,i.jsx)(s.a,{href:"#to-set-up-a-z-wave-server",children:"搭建 Z-Wave 服务器"}),"的步骤操作，从第 3 步开始。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果您已经在使用其他适配器的 Z-Wave，则会打开",(0,i.jsx)(s.strong,{children:"迁移到新适配器"}),"对话框。选择",(0,i.jsx)(s.strong,{children:"提交"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 会备份旧适配器上的网络。"}),`
`,(0,i.jsxs)(s.li,{children:["收到提示时，拔下旧适配器并选择",(0,i.jsx)(s.strong,{children:"提交"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"结果：Home Assistant 将网络恢复到新适配器上。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果您将现有适配器移到了 ESPHome 设备上，请选择",(0,i.jsx)(s.strong,{children:"推荐安装"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"结果：Home Assistant 会确认迁移成功。您的 Z-Wave 设备和实体保持不变。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"z-wave-js-应用中的变化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-js-应用中的变化",children:"#"}),"Z-Wave JS 应用中的变化"]}),`
`,(0,i.jsx)(s.p,{children:"当适配器连接到 ESPHome 设备时，Z-Wave JS 应用会通过网络而不是 USB 端口连接到它。Home Assistant 会为您完成此设置。您无需在应用中更改任何设置。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在应用的",(0,i.jsx)(s.strong,{children:"配置"}),"选项卡上，",(0,i.jsx)(s.strong,{children:"设备"}),"选项不再被设置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Socket"})," 选项保存 ESPHome 设备的地址，例如 ",(0,i.jsx)(s.code,{children:"esphome://192.168.1.50:6053"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果 ESPHome 设备使用 API 加密，该地址还会包含加密密钥。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 ESPHome 设备的 IP 地址发生变化，Home Assistant 会自动更新 ",(0,i.jsx)(s.strong,{children:"Socket"})," 选项。"]}),`
`,(0,i.jsx)(s.li,{children:"该应用一次只能连接一个适配器。要同时使用 USB 适配器和连接到 ESPHome 设备的适配器，您需要第二个 Z-Wave JS 服务器。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"将-z-wave-网络迁移到新适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-z-wave-网络迁移到新适配器",children:"#"}),"将 Z-Wave 网络迁移到新适配器"]}),`
`,(0,i.jsx)(s.p,{children:"如果您已有 Z-Wave 网络并希望将其适配器更换为新适配器，请执行此操作。包含所有实体的 Z-Wave 集成将保留在 Home Assistant 中。新适配器会被添加到 Home Assistant 并与现有网络配对。"}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
您无法在同一个 Z-Wave JS 应用实例上同时运行两个 Z-Wave 适配器。如果您只想使用单个应用实例，则需要将网络迁移到新适配器。如果您想同时使用两个适配器，则需要第二个 Z-Wave JS Server 实例。您可以在单独的容器中运行这个额外的 Z-Wave JS Server 实例，或者在 Home Assistant 之外的另一个系统上运行 Z-Wave JS Server 或 Z-Wave JS UI。`})}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 管理员权限"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"设备特定的前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备特定的前提条件",children:"#"}),"设备特定的前提条件"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"从 500 系列适配器迁移"}),`
`,(0,i.jsx)(s.p,{children:"在开始迁移之前，您需要将适配器更新到 SDK 6.61+"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"查看您的设备文档，了解是否可以更新以及如何更新。"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://aeotec.freshdesk.com/support/solutions/articles/6000252294-z-stick-gen5-v1-02-firmware-update",rel:"noopener noreferrer",target:"_blank",children:"Aeotec Z-Stick 5 的更新步骤"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"迁移到 Aeotec Z-Stick 10 Pro"}),`
`,(0,i.jsx)(s.p,{children:"在开始迁移之前，请将 Z-Stick 10 Pro 的 Z-Wave 固件更新到 7.23.2 或更高版本。较旧的固件可能导致迁移失败，尤其是从 500 系列适配器迁移时。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://aeotec.freshdesk.com/support/solutions/articles/6000279576",rel:"noopener noreferrer",target:"_blank",children:"Aeotec Z-Stick 10 Pro 的更新步骤"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"从 Nortek HUSBZB-1 适配器迁移"}),`
`,(0,i.jsx)(s.p,{children:"没有简便的方法可以更新该设备。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您需要重新搭建一个新网络。"}),`
`,(0,i.jsxs)(s.li,{children:[`如果您熟悉焊接操作：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["一些用户报告称，他们能够通过",(0,i.jsx)(s.a,{href:"https://community.hubitat.com/t/guide-nortek-husbzb-1-nvm-backup-restore-and-updating-z-wave-firmware/48012",rel:"noopener noreferrer",target:"_blank",children:"此更新步骤（需要焊接）"}),"升级 ",(0,i.jsx)(s.strong,{children:"Nortek HUSBZB-1"})," 的固件。"]}),`
`,(0,i.jsx)(s.li,{children:"该过程非常复杂。很可能从头开始反而更快。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"将-z-wave-网络迁移到新适配器的步骤",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-z-wave-网络迁移到新适配器的步骤",children:"#"}),"将 Z-Wave 网络迁移到新适配器的步骤"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_zwave_js/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_zwave_js.svg",alt:"Open Settings > Connectivity > Z-Wave in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Migrate adapter"})," 下，选择 ",(0,i.jsx)(s.strong,{children:"Migrate"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["当 ",(0,i.jsx)(s.strong,{children:"Unplug your old adapter"}),` 对话框出现时，拔下您的旧适配器。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"现在移除旧设备非常重要，因为它可能会干扰新设备。即使它可能不会立即报错，也可能会导致问题。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"连接新适配器。"}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Select your Z-Wave device"}),` 对话框中，选择您刚刚连接的 Z-Wave 适配器。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"通常，您可以选择连接到 USB 端口的设备。"}),`
`,(0,i.jsxs)(s.li,{children:["如果新适配器是通过网络连接的，请选择 ",(0,i.jsx)(s.strong,{children:"Use Socket"}),"。然后，在 ",(0,i.jsx)(s.strong,{children:"Socket device path"}),` 中输入其地址。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["对于连接到 ESPHome 设备的适配器，输入 ",(0,i.jsx)(s.code,{children:"esphome://"})," 加上 ESPHome 设备的 IP 地址。Home Assistant 通常会自动找到这些适配器。详情请参阅",(0,i.jsx)(s.a,{href:"#using-a-z-wave-adapter-connected-to-an-esphome-device",children:"使用连接到 ESPHome 设备的 Z-Wave 适配器"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"新适配器现在正在与您现有的 Z-Wave 网络配对。"}),`
`,(0,i.jsxs)(s.li,{children:["故障排除：如果迁移失败，可能是因为您误选了 ",(0,i.jsx)(s.strong,{children:"Use Socket"}),`。如果您使用的是基于 USB 的控制器，请重新插入旧适配器，并等待网络重新加载。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"一旦旧适配器连接并且网络正常运行，请重复迁移步骤。"}),`
`,(0,i.jsxs)(s.li,{children:["这次请确保选择新的控制器（而不是 ",(0,i.jsx)(s.strong,{children:"Use Socket"}),"）。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`迁移完成后，检查是否需要重命名适配器。如果您之前更改过名称，新适配器可能会保留旧适配器的名称。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在左上角，选择返回按钮回到集成页面。"}),`
`,(0,i.jsx)(s.li,{children:"在设备列表中，检查设备名称。"}),`
`,(0,i.jsx)(s.li,{children:"要更改设备名称，请选择 [mdi:pencil] 按钮。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"从-z-wave-js-ui-迁移到-z-wave-js-应用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-z-wave-js-ui-迁移到-z-wave-js-应用",children:"#"}),"从 Z-Wave JS UI 迁移到 Z-Wave JS 应用"]}),`
`,(0,i.jsx)(s.p,{children:"如果您一直在使用 Z-Wave JS UI 应用，可以迁移到 Z-Wave JS 应用，而无需重新配对您的设备。Z-Wave JS 应用是 Z-Wave JS UI 应用的后继者，提供更好的体验和更多功能。迁移过程包括安装 Z-Wave JS 应用，它会自动从 Z-Wave JS UI 应用接管。"}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-3",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 的管理员权限"}),`
`,(0,i.jsx)(s.li,{children:"您的 Z-Wave 网络当前由 Z-Wave JS UI 应用管理"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"安装必要的应用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装必要的应用",children:"#"}),"安装必要的应用"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > Z-Wave JS in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["通过选择 ",(0,i.jsx)(s.strong,{children:"Install"}),` 安装 Z-Wave JS 应用。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"暂时不要启动该应用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`安装必要的辅助应用：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["安装 ",(0,i.jsxs)(s.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-ssh-app",children:[(0,i.jsx)(s.strong,{children:"Terminal & SSH"})," 应用"]}),"，以便您可以在 Home Assistant 主机上运行命令。"]}),`
`,(0,i.jsxs)(s.li,{children:["安装一个允许您在 Home Assistant 主机上上传和编辑文件的应用，例如 ",(0,i.jsxs)(s.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-file-editor-app",children:[(0,i.jsx)(s.strong,{children:"File Editor"})," 应用"]})," 或 ",(0,i.jsxs)(s.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-studio-code-server-app",children:[(0,i.jsx)(s.strong,{children:"Studio Code Server"})," 应用"]}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"从-z-wave-js-ui-下载备份",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-z-wave-js-ui-下载备份",children:"#"}),"从 Z-Wave JS UI 下载备份"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["打开 ",(0,i.jsx)(s.strong,{children:"Z-Wave JS UI"})," 网页界面，前往 ",(0,i.jsx)(s.strong,{children:"Store"})," 标签页。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-store-tab.png",alt:"Z-Wave JS UI 网页界面中的 Store 标签页"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"下载备份："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在右下角，选择 ",(0,i.jsx)(s.strong,{children:"Download"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-download-backup.png",alt:"Z-Wave JS UI 网页界面中的 Download 按钮"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["停止 ",(0,i.jsx)(s.strong,{children:"Z-Wave JS UI"})," 应用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"运行迁移脚本",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行迁移脚本",children:"#"}),"运行迁移脚本"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["从 ",(0,i.jsx)(s.code,{children:"https://gist.github.com/AlCalzone/eb0947a39a3ff91c053f259f0ac4efc3#file-migrate_to_zwave_js_app-sh"})," 下载迁移脚本 ",(0,i.jsx)(s.code,{children:".zip"})," 文件。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["解压 zip 文件并找到 ",(0,i.jsx)(s.code,{children:"migrate_to_zwave_js_app.sh"})," 脚本。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["找到您从 Z-Wave JS UI 网页界面下载的备份文件。它应该是一个 ",(0,i.jsx)(s.code,{children:".zip"})," 文件。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"打开 Studio Code Server 或 SSH 应用。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["将备份文件和迁移脚本上传到一个临时文件夹，最好是 ",(0,i.jsx)(s.code,{children:"/tmp"})," 文件夹。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["打开终端，然后使用 ",(0,i.jsx)(s.code,{children:"cd /tmp"})," 导航到 ",(0,i.jsx)(s.code,{children:"/tmp"})," 文件夹。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-tmp-1.png",alt:"在终端中导航到临时文件夹"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["通过运行 ",(0,i.jsx)(s.code,{children:"chmod +x ./migrate_to_zwave_js_app.sh"})," 使脚本可执行"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-run-chmod.png",alt:"在终端中使脚本可执行"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["运行 ",(0,i.jsx)(s.code,{children:"./migrate_to_zwave_js_app.sh <backup-filename>"}),"，然后按照屏幕上的说明操作："]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-run-script.png",alt:"在终端中运行迁移脚本"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"重新配置-z-wave-集成以使用-z-wave-js-应用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置-z-wave-集成以使用-z-wave-js-应用",children:"#"}),"重新配置 Z-Wave 集成以使用 Z-Wave JS 应用"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/?domain=zwave_js",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-reconfigure.png",alt:"重新配置 Z-Wave 集成"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure the current adapter"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-reconfigure-adapter.png",alt:"重新配置当前适配器"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["根据您的控制器连接方式，您可能需要勾选或取消勾选 ",(0,i.jsx)(s.strong,{children:"Use the Z-Wave JS app"})," 复选框。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.em,{children:"选项 1："})," 如果您使用的是基于 USB 或基于 TCP 的控制器："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["勾选 ",(0,i.jsx)(s.strong,{children:"Use the Z-Wave JS app"})," 复选框。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在下一步中，选择您的控制器并选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-select-adapter-1.png",alt:"重新配置当前适配器"})}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.em,{children:"选项 2："})," 如果您使用的是 GPIO 模块，或者您的控制器没有出现在列表中："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["取消勾选 ",(0,i.jsx)(s.strong,{children:"Use the Z-Wave JS app"})," 复选框。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"输入您的 Z-Wave JS 应用的连接详情："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"URL"})," 字段中，输入 ",(0,i.jsx)(s.code,{children:"ws://core-zwave-js:3000"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-js-ui-migration-enter-url.png",alt:"重新配置当前适配器"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["删除您为迁移上传到 ",(0,i.jsx)(s.code,{children:"/tmp"})," 文件夹的临时文件。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["完成！您的 Z-Wave JS 应用现在正在管理您的 Z-Wave 网络。您现在可以卸载 Z-Wave JS UI 应用。步骤请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/os/apps/index.html#uninstalling-an-app",children:"卸载应用"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-z-wave-js-应用中覆盖适配器的射频区域",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-z-wave-js-应用中覆盖适配器的射频区域",children:"#"}),"在 Z-Wave JS 应用中覆盖适配器的射频区域"]}),`
`,(0,i.jsx)(s.p,{children:"Z-Wave 设备使用的频率取决于您所在的区域。对于 700 和 800 系列适配器，此频率可以更改。终端设备的频率无法更改，因此您需要确保购买适合您所在区域的设备。"}),`
`,(0,i.jsx)(s.p,{children:"如果您使用的是 Z-Wave JS 应用，Home Assistant 会自动更改射频区域以匹配您所在的区域/国家。如有需要，您可以覆盖此设置。"}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-4",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 的管理员权限"}),`
`,(0,i.jsx)(s.li,{children:"您所有的 Z-Wave 设备都必须是为该区域指定的"}),`
`,(0,i.jsxs)(s.li,{children:["注意：此步骤仅在您的适配器是",(0,i.jsx)(s.a,{href:"#to-set-up-a-z-wave-server",children:"通过 Z-Wave JS 应用设置的"}),"情况下适用"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"覆盖-z-wave-适配器的射频区域",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#覆盖-z-wave-适配器的射频区域",children:"#"}),"覆盖 Z-Wave 适配器的射频区域"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > Z-Wave JS in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开 ",(0,i.jsx)(s.strong,{children:"Configuration"})," 标签页。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Options"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"Radio Frequency Region"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Automatic"})," 会根据 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System > General in your Home Assistant instance."})})," 下定义的位置设置区域。"]}),`
`,(0,i.jsx)(s.li,{children:"对于支持 Long Range 的区域，如果适配器支持，它会使用 Long Range。"}),`
`,(0,i.jsxs)(s.li,{children:[`如果您手动设置区域，请在可用的情况下选择 Long Range 选项之一：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Europe (Long Range)"})," 或 ",(0,i.jsx)(s.strong,{children:"USA (Long Range)"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"即使选择了 Long Range 选项，您仍然可以添加不支持 Long Range 的设备。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要应用更改，请选择 ",(0,i.jsx)(s.strong,{children:"Save"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您的 Z-Wave 适配器现在已准备好与为您所选区域指定的设备通信。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要恢复默认设置并使用 Home Assistant 定义的区域，请在 ",(0,i.jsx)(s.strong,{children:"Radio Frequency Region"})," 下选择 ",(0,i.jsx)(s.strong,{children:"Automatic"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"备份您的-z-wave-网络",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份您的-z-wave-网络",children:"#"}),"备份您的 Z-Wave 网络"]}),`
`,(0,i.jsx)(s.p,{children:"建议在对 Z-Wave 网络进行任何重大更改之前创建备份。例如，在从一个适配器迁移到另一个适配器之前，或在重置适配器之前。备份会存储 Z-Wave 适配器的非易失性存储器（NVM），其中包含您的网络信息，包括已配对的设备。它以二进制文件的形式存储，您可以下载。"}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-5",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 的管理员权限"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"备份您的-z-wave-网络-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份您的-z-wave-网络-1",children:"#"}),"备份您的 Z-Wave 网络"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_zwave_js/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_zwave_js.svg",alt:"Open Settings > Connectivity > Z-Wave in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Download backup"})," 下，选择 ",(0,i.jsx)(s.strong,{children:"Download"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"结果"}),"：备份文件被下载到您发起下载的设备上。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"完成！将备份文件存放在安全的地方，以备日后需要恢复 Z-Wave 网络时使用。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"从备份恢复您的-z-wave-网络",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从备份恢复您的-z-wave-网络",children:"#"}),"从备份恢复您的 Z-Wave 网络"]}),`
`,(0,i.jsx)(s.p,{children:"您可以从备份恢复您的 Z-Wave 网络。"}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-6",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 的管理员权限"}),`
`,(0,i.jsxs)(s.li,{children:["已下载",(0,i.jsx)(s.a,{href:"#backing-up-your-z-wave-network",children:"备份"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"从备份恢复-z-wave-网络",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从备份恢复-z-wave-网络",children:"#"}),"从备份恢复 Z-Wave 网络"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_zwave_js/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_zwave_js.svg",alt:"Open Settings > Connectivity > Z-Wave in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Restore from backup"})," 下，选择 ",(0,i.jsx)(s.strong,{children:"Restore"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"选择您要从中恢复的备份。"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"结果"}),"：Z-Wave 网络正在恢复，属于该网络的设备应该会重新出现。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"更新-z-wave-设备的固件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-z-wave-设备的固件",children:"#"}),"更新 Z-Wave 设备的固件"]}),`
`,(0,i.jsxs)(s.p,{children:["支持固件更新元数据命令类（Firmware Update Metadata Command Class）的适配器和设备允许您通过上传固件文件来更新固件。在这种情况下，您可以从 Home Assistant 中的设备页面启动固件更新。请参阅设备制造商的文档以找到相应的固件文件。一个例子是 ",(0,i.jsx)(s.a,{href:"https://www.support.getzooz.com/kb/article/1158-zooz-ota-firmware-files/",rel:"noopener noreferrer",target:"_blank",children:"Zooz 的固件页面"}),"。"]}),`
`,(0,i.jsxs)(a.P,{type:"note",title:"Note",children:[(0,i.jsxs)(s.p,{children:[`
`,(0,i.jsx)(s.strong,{children:"固件更新导致设备损坏的风险"})]}),(0,i.jsx)(s.p,{children:"固件更新可能会损坏您的 Z-Wave 设备。"}),(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在更新您的 Z-Wave 设备之前，请确保确实需要更新，并且您拥有与您的设备匹配的正确固件文件。"}),`
`,(0,i.jsx)(s.li,{children:"一旦您启动了更新过程，就不得中断更新过程，而应让它完成。"}),`
`]}),(0,i.jsx)(s.p,{children:"Home Assistant 和 Z-Wave JS 团队不对固件更新导致的任何设备损坏承担任何责任，并且如果您因固件更新而使设备无法使用，他们将无法为您提供帮助。"})]}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-7",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 的管理员权限"}),`
`,(0,i.jsx)(s.li,{children:"已从制造商网站下载固件文件"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"更新-z-wave-设备的固件-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-z-wave-设备的固件-1",children:"#"}),"更新 Z-Wave 设备的固件"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_zwave_js/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_zwave_js.svg",alt:"Open Settings > Connectivity > Z-Wave in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Devices"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"然后选择您要更新的设备。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Device info"})," 下，选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Update"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`选择您之前下载到计算机的固件文件。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"注意：设备损坏的风险"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`请确保选择正确的固件文件。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"错误的固件文件可能会损坏您的设备。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`一旦您启动更新过程，就必须等待更新完成。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"中断的更新可能会损坏您的设备。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Begin firmware update"})," 并等待其完成。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"重置-z-wave-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置-z-wave-适配器",children:"#"}),"重置 Z-Wave 适配器"]}),`
`,(0,i.jsx)(s.p,{children:"建议在重置设备之前备份您的 Z-Wave 网络。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"适配器将忘记与其配对的所有设备。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"该网络的所有 Z-Wave 设备都将从 Home Assistant 中移除。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果重置时仍有设备与适配器配对，它们必须先经过剔除流程才能重新配对。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"设备固件将保留在设备上。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-8",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-8",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 的管理员权限"}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#backing-up-your-z-wave-network",children:"备份您的 Z-Wave 网络"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#removing-a-device-from-the-current-z-wave-network",children:"从网络中移除所有与您的适配器配对的设备"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"移除可以由任何适配器完成，而不仅仅是最初管理网络的那个适配器。理论上，这也可以在稍后进行。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"重置-z-wave-适配器-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置-z-wave-适配器-1",children:"#"}),"重置 Z-Wave 适配器"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Z-Wave"})," 集成。然后，选择控制器。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.strong,{children:"Device info"})," 下，选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Factory reset"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-controller-commands.png",alt:"显示 Z-Wave 适配器设备面板的截图"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在设备信息页面上，检查 ",(0,i.jsx)(s.strong,{children:"Activity"})," 面板。当您看到状态实体变为不可用时，重置过程已完成。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您现在可以拔下适配器，用它来启动一个新网络，或者将其转交给他人。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["如果您不再需要 Z-Wave 集成，可以将其从 Home Assistant 中",(0,i.jsx)(s.a,{href:"#removing-z-wave-js-from-home-assistant",children:"移除"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"特殊的-z-wave-实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#特殊的-z-wave-实体",children:"#"}),"特殊的 Z-Wave 实体"]}),`
`,(0,i.jsx)(s.p,{children:"Z-Wave 集成提供了几个特殊实体，其中一些可用于每个 Z-Wave 设备，另一些则根据设备而有条件地提供。"}),`
`,(0,i.jsxs)(s.h3,{id:"每个-z-wave-设备都可用的实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每个-z-wave-设备都可用的实体",children:"#"}),"每个 Z-Wave 设备都可用的实体"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Node status"})," 传感器：此传感器显示给定 Z-Wave 设备的节点状态。该传感器",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。可用的节点状态在 ",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/api/node?id=status",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 文档"}),"中有说明。它们可以用于状态更改自动化中。例如，在设备失效时 ping 它，或在它唤醒时刷新值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Ping"})," 按钮：可以按下此按钮来 ping 设备。它是 ",(0,i.jsx)(s.code,{children:"zwave_js.ping"})," 动作的替代方案。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Adapter/node statistics"})," 传感器：Z-Wave JS 收集",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/api/node?id=quotstatistics-updatedquot",rel:"noopener noreferrer",target:"_blank",children:"节点"}),"与",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/api/controller?id=quotstatistics-updatedquot",rel:"noopener noreferrer",target:"_blank",children:"适配器"}),"之间通信的统计信息。这些统计信息可用于排查您环境中的射频问题。这些统计信息可在网络配置和设备信息面板中查看。但它们也可以作为默认禁用的传感器提供。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"条件实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件实体",children:"#"}),"条件实体"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"手动闲置通知"}),"按钮：设备上具有闲置状态的任何通知命令类（Notification Command Class，CC）值都会有一个对应的按钮实体。当通知没有自动清除时，可以使用此按钮实体手动将其闲置。一个设备可以有多个通知 CC 值，例如一个用于检测烟雾，一个用于检测一氧化碳。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"仅在-ui-中可用的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仅在-ui-中可用的功能",children:"#"}),"仅在 UI 中可用的功能"]}),`
`,(0,i.jsxs)(s.h2,{id:"子设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#子设备",children:"#"}),"子设备"]}),`
`,(0,i.jsxs)(s.p,{children:["一些具有多个通道的 Z-Wave 设备，例如双联墙壁开关或电源插排，会为其通道添加",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#parent-and-child-devices",children:"子设备"}),`。
当 Z-Wave JS 中的设备配置描述了设备的通道时，就会出现这种情况。
根据该描述，每个通道会获得自己的子设备，或者属于同一组的通道共享一个子设备，例如电能表一个钳位的通道。
并非每个具有多个通道的设备都会获得子设备。如果您的设备没有，其所有通道的实体都会保留在主设备上。`]}),`
`,(0,i.jsxs)(s.p,{children:[`Home Assistant 会在子设备的实体名称前显示父设备的名称。
为了区分各个通道，您可以`,(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#renaming-a-device",children:"重命名子设备"}),"，例如重命名为 ",(0,i.jsx)(s.code,{children:"Lamp"}),"，或者",(0,i.jsx)(s.a,{href:"/home-assistant/docs/organizing/areas/index.html#to-assign-a-device-to-an-area",children:"为其分配自己的区域"}),`。
当子设备拥有自己的区域时，Home Assistant 会省略父设备的名称。`]}),`
`,(0,i.jsxs)(s.h2,{id:"仅在-ui-中可用的功能-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仅在-ui-中可用的功能-1",children:"#"}),"仅在 UI 中可用的功能"]}),`
`,(0,i.jsx)(s.p,{children:"所有这些功能都可以在 Z-Wave 集成配置面板或 Z-Wave 设备的设备面板中访问。"}),`
`,(0,i.jsxs)(s.h3,{id:"集成配置面板",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成配置面板",children:"#"}),"集成配置面板"]}),`
`,(0,i.jsx)(s.p,{children:"以下功能可以从集成配置面板中访问："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-integration-config-panel.png",alt:"Z-Wave 集成配置面板"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"添加设备"}),"：右下角的按钮。允许您预配置 SmartStart 设备，或启动将新设备添加到网络中的包含流程。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"我的网络"}),"部分让您可以访问 Z-Wave 网络的设备和实体列表。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"显示地图"}),"：让您查看 Z-Wave 网络的可视化表示，显示设备以及它们之间的路由。这有助于排查网络中的问题。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"选项"})," > ",(0,i.jsx)(s.strong,{children:"移除设备"}),"：启动",(0,i.jsx)(s.a,{href:"#removing-a-device-from-a-foreign-z-wave-network",children:"从网络中移除外来设备"}),"的排除流程。这允许您移除仍与其他 Z-Wave 适配器配对的设备。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"选项"})," > ",(0,i.jsx)(s.strong,{children:"发现并分配新路由"}),"：发现适配器与设备之间的新路由。当设备或适配器移动到新位置，或者您的网络出现严重问题时，这会很有用。发现过程会产生大量网络流量，应谨慎使用。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/api/controller?id=quotstatistics-updatedquot",rel:"noopener noreferrer",target:"_blank",children:"统计信息"})}),"：提供适配器与其他设备之间通信的统计信息，帮助您排查网络的射频（RF）质量问题。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"日志"}),"：提供对 Z-Wave JS 日志的访问，有助于排查网络问题。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"分析"}),"：允许您选择加入或退出 Z-Wave JS 项目收集的遥测数据，以帮助开发人员和制造商做出明智决策。此遥测默认禁用，必须选择加入才能激活。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"网络信息"}),"：关于您的 Z-Wave 网络的元数据，例如 Home ID、服务器版本或服务器 URL。在排查网络问题或联系支持时，这些信息会很有帮助。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"下载备份"}),"：创建并",(0,i.jsx)(s.a,{href:"#backing-up-your-z-wave-network",children:"下载 Z-Wave 网络的备份"}),"。备份包含 Z-Wave 适配器的非易失性存储器（NVM），其中包括所有已配对的设备。建议在对 Z-Wave 网络进行任何重大更改（例如迁移到新适配器或重置适配器）之前创建备份。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"从备份恢复"}),"：",(0,i.jsx)(s.a,{href:"#restoring-a-z-wave-network-from-backup",children:"从您之前下载的备份文件恢复 Z-Wave 网络"}),"。这在迁移到新适配器时，或者在重置适配器后想要恢复网络时非常有用。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"迁移适配器"}),"：允许您",(0,i.jsx)(s.a,{href:"#migrating-a-z-wave-network-to-a-new-adapter",children:"将 Z-Wave 网络迁移到新适配器"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"关于网络信息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于网络信息",children:"#"}),"关于网络信息"]}),`
`,(0,i.jsxs)(s.p,{children:["集成配置面板中的",(0,i.jsx)(s.strong,{children:"网络信息"}),"部分显示有关您的 Z-Wave 网络及其运行软件的元数据。在排查问题或联系支持时，这些信息非常有用。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Home ID"}),"：分配给您的 Z-Wave 网络的唯一标识符。与您的网络配对的每个设备都共享此 ID。它可用于验证设备是否属于您的网络，或在寻求帮助时识别您的网络。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"驱动版本"}),"：在您的 Z-Wave JS 服务器上运行的 ",(0,i.jsx)(s.a,{href:"https://github.com/zwave-js/node-zwave-js",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 驱动"}),"的版本。驱动是直接与 Z-Wave 适配器通信的核心库。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"服务器版本"}),"：在您的环境中运行的 ",(0,i.jsx)(s.a,{href:"https://github.com/zwave-js/zwave-js-server",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 服务器"}),"的版本。服务器充当 Z-Wave JS 驱动与 Home Assistant 之间的桥梁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"服务器 URL"}),"：Home Assistant 用于连接到您的 Z-Wave JS 服务器的 WebSocket URL，例如 ",(0,i.jsx)(s.code,{children:"ws://homeassistant.local:3000"}),"。当您需要验证或重新配置 Home Assistant 与 Z-Wave JS 服务器之间的连接时，这会很有用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"集成菜单",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成菜单",children:"#"}),"集成菜单"]}),`
`,(0,i.jsxs)(s.p,{children:[`某些功能可以从集成本身的菜单中访问。由于它们并非 Z-Wave 特有，此处不再详细描述。
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-integration-menu.png",alt:"Z-Wave 集成配置面板"})]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsxs)(s.strong,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#download-diagnostics",children:"下载诊断信息"}),"："]}),"导出一个 JSON 文件，描述注册到此集成的所有设备的实体。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"网络设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络设备",children:"#"}),"网络设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下功能可以从网络上除适配器之外的任何 Z-Wave 设备的设备面板中访问："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-device-info.png",alt:"Z-Wave 设备面板"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"配置："}),"提供一种简便的方式来查找和更新设备的配置参数。虽然已有用于设置配置参数值的动作，但此 UI 有时对于一次性更改来说使用起来更快。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重新访谈："}),"强制设备再次经历访谈流程，以便 Z-Wave JS 能够发现其所有功能。如果您没有看到设备的所有预期实体，这会很有帮助。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重建路由："}),"发现适配器与设备之间的新路由。如果您认为设备出现了意外的延迟或射频（RF）问题，请使用此功能。在此过程中，设备的响应可能会变慢。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"删除："}),`打开一个对话框，提供以下移除设备的选项：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"通过排除将其从网络中移除"}),`
`,(0,i.jsx)(s.li,{children:"将故障设备从适配器中移除，但不将其从网络中排除"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsxs)(s.strong,{children:[(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/api/node?id=quotstatistics-updatedquot",rel:"noopener noreferrer",target:"_blank",children:"统计信息"}),"："]}),"提供此设备与适配器之间通信的统计信息，帮助您排查设备的射频（RF）问题。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"更新："}),"使用手动上传的固件文件更新设备的固件。只有部分设备支持此功能（适配器以及具有固件更新元数据命令类的设备）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"下载诊断信息："}),"导出一个 JSON 文件，描述此特定设备的实体。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsxs)(s.p,{children:["会触发两种类型的事件：通知事件和值通知事件。您可以使用事件 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open tools in Home Assistant in your Home Assistant instance."})})," 工具并分别订阅 ",(0,i.jsx)(s.code,{children:"zwave_js_notification"})," 或 ",(0,i.jsx)(s.code,{children:"zwave_js_value_notification"})," 事件来测试会收到哪些事件。一旦您了解了事件数据的样子，就可以用它来创建自动化。"]}),`
`,(0,i.jsxs)(s.h3,{id:"节点事件notification",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#节点事件notification",children:"#"}),"节点事件（Notification）"]}),`
`,(0,i.jsxs)(s.p,{children:["有关通知事件数据的说明，请查看 ",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/api/node?id=quotnotificationquot",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 通知事件文档"}),"。这些事件以 ",(0,i.jsx)(s.code,{children:"zwave_js_notification"})," 事件类型触发。"]}),`
`,(0,i.jsxs)(s.p,{children:["通知事件数据可用于触发自动化，既可以在自动化 UI 中，也可以在 YAML 中通过事件平台使用。通过在",(0,i.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#listening-to-events",children:"工具"}),"中订阅 zwave_js_notification 事件来查看事件的详细信息。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Fires whenever the lock is unlocked by the keypad."})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zwave_js_notification"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      node_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 14"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_label"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Keypad unlock operation"'})]})]})})}),`
`,(0,i.jsxs)(s.h4,{id:"通知命令类notification-command-class",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知命令类notification-command-class",children:"#"}),"通知命令类（Notification Command Class）"]}),`
`,(0,i.jsxs)(s.p,{children:["这些是使用通知命令类的设备触发的通知事件。下面示例中的 ",(0,i.jsx)(s.code,{children:"parameters"})," 属性是可选的，当包含该属性时，属性中的键会因事件而异。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "domain"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zwave_js"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "node_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "endpoint"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "home_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "974823419"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ad8098fe80980974"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 113"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notification"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 6"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "label"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Access Control"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_label"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Keypad lock operation"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "parameters"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"userId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(s.h4,{id:"多级开关命令类multilevel-switch-command-class",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多级开关命令类multilevel-switch-command-class",children:"#"}),"多级开关命令类（Multilevel Switch Command Class）"]}),`
`,(0,i.jsx)(s.p,{children:"这些是使用多级开关命令类的设备触发的通知事件。其中包括开始级别变化和停止级别变化的事件。这些事件通常用于像 Aeotec Nano Dimmer 这样带有外部开关的设备，以响应长按按钮。"}),`
`,(0,i.jsxs)(s.h5,{id:"开始级别变化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开始级别变化",children:"#"}),"开始级别变化"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "domain"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zwave_js"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "node_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "endpoint"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "home_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 974823419"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2f44f0d4152be3123f7ad40cf3abd095"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 38"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Multilevel Switch"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_type_label"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "label 1"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "direction"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "up"'})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"},"})})]})})}),`
`,(0,i.jsxs)(s.h5,{id:"停止级别变化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#停止级别变化",children:"#"}),"停止级别变化"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "domain"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zwave_js"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "node_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 8"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "endpoint"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "home_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3803689189"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2f44f0d4152be3123f7ad40cf3abd095"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 38"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Multilevel Switch"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_type_label"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "label 2"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "direction"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"},"})})]})})}),`
`,(0,i.jsxs)(s.h4,{id:"入口控制命令类entry-control-command-class",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#入口控制命令类entry-control-command-class",children:"#"}),"入口控制命令类（Entry Control Command Class）"]}),`
`,(0,i.jsx)(s.p,{children:"这些是使用入口控制命令类的设备触发的通知事件。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "domain"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zwave_js"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "node_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "endpoint"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "home_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "974823419"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ad8098fe80980974"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 111"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Entry Control"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 6"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_type_label"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "label 1"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "data_type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "data_type_label"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "label 2"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_data"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "555"'})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"场景事件value-notification",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景事件value-notification",children:"#"}),"场景事件（Value Notification）"]}),`
`,(0,i.jsxs)(s.p,{children:["值通知用于无状态值，例如 ",(0,i.jsx)(s.code,{children:"Central Scenes"})," 和 ",(0,i.jsx)(s.code,{children:"Scene Activation"}),"。这些事件以 ",(0,i.jsx)(s.code,{children:"zwave_js_value_notification"})," 事件类型触发。"]}),`
`,(0,i.jsx)(s.p,{children:"值通知示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "domain"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zwave_js"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "node_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "home_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "974823419"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "endpoint"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ad8098fe80980974"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 91"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Central Scene"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "label"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Event value"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "property"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "scene"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "property_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "scene"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "property_key"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "001"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "property_key_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "001"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "value"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "KeyPressed"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "value_raw"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"值更新事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值更新事件",children:"#"}),"值更新事件"]}),`
`,(0,i.jsxs)(s.p,{children:["由于某些设备不遵循 Z-Wave 规范，存在设备发送了值更新但 Home Assistant 中未检测到状态变化的情况。为弥补这一差距，可以监听 ",(0,i.jsx)(s.code,{children:"zwave_js_value_updated"})," 事件，以捕获受影响实体接收到的任何值更新。此事件",(0,i.jsx)(s.strong,{children:"按设备和按实体域启用"}),"，并且这些实体的 ",(0,i.jsx)(s.code,{children:"assumed_state"})," 将被设置为 ",(0,i.jsx)(s.code,{children:"true"}),"。此更改会影响这些实体的 UI 外观；如果您希望 UI 与未将 ",(0,i.jsx)(s.code,{children:"assumed_state"})," 设置为 ",(0,i.jsx)(s.code,{children:"true"})," 的同类型其他实体一致，可以通过",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#assumed_state",children:"实体自定义"}),"覆盖该设置。"]}),`
`,(0,i.jsx)(s.p,{children:"以下设备目前支持此事件："}),`















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"品牌"}),(0,i.jsx)(s.th,{children:"型号"}),(0,i.jsx)(s.th,{children:"实体域"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Vision Security"}),(0,i.jsx)(s.td,{children:"ZL7432 In Wall Dual Relay Switch"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"switch"})})]})})]}),`
`,(0,i.jsx)(s.p,{children:"值更新示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "node_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "home_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "974823419"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ad8098fe80980974"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "entity_id"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "switch.in_wall_dual_relay_switch"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 37"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command_class_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Switch Binary"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "endpoint"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "property"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "currentValue"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "property_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "currentValue"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "property_key"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "property_key_name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "value"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "value_raw"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(s.p,{children:"当需要获取新状态时，可以使用此事件触发值的刷新。以下是一个自动化示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zwave_js_value_updated"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.in_wall_dual_relay_switch"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zwave_js.refresh_value"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.in_wall_dual_relay_switch_2"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.in_wall_dual_relay_switch_3"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{id:"automations"}),`
`,(0,i.jsx)(s.a,{id:"zwave_jsvalue_updated"}),`
`,(0,i.jsx)(s.a,{id:"zwave_jsvalue_updated-trigger"}),`
`,(0,i.jsx)(s.a,{id:"zwave_jsevent"}),`
`,(0,i.jsx)(s.a,{id:"zwave_jsevent-trigger"})]}),`
`,(0,i.jsxs)(s.h2,{id:"触发器列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"条件列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"不使用-z-wave-js-应用设置-z-wave-服务器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不使用-z-wave-js-应用设置-z-wave-服务器",children:"#"}),"不使用 Z-Wave JS 应用设置 Z-Wave 服务器"]}),`
`,(0,i.jsx)(s.p,{children:"如果您使用的是 Home Assistant Container，或者不想使用内置的 Z-Wave JS 应用，则需要自行运行 Z-Wave JS Server，Z-Wave 集成将连接到该服务器。"}),`
`,(0,i.jsxs)(s.h3,{id:"运行-z-wave-js-server",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行-z-wave-js-server",children:"#"}),"运行 ",(0,i.jsx)(s.a,{href:"https://github.com/zwave-js/zwave-js-server",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS Server"})]}),`
`,(0,i.jsx)(s.p,{children:"此应用程序提供您的 Z-Wave 适配器与 Home Assistant 之间的连接。Home Assistant Z-Wave 集成通过 WebSocket 连接连接到此服务器。您需要先运行此 Z-Wave JS 服务器，然后才能使用该集成。"}),`
`,(0,i.jsx)(s.p,{children:`有多种方式可以运行此服务器：
下图说明了选项 1 和选项 3，它们仅适用于 Home Assistant OS。`}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/z-wave/z-wave-server-install-options-1-2.png",alt:"安装选项 1 和 3 概览"})}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"选项 1：官方 Z-Wave JS 应用，如上所述"})}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:"此选项仅适用于 Home Assistant Operating System（推荐的安装类型）安装。"})}),`
`,(0,i.jsxs)(s.p,{children:["此应用（以前称为附加组件）只能通过 Home Assistant 中内置的 Z-Wave 控制面板进行配置。如果您按照标准的",(0,i.jsx)(s.a,{href:"#setting-up-a-z-wave-server-using-the-z-wave-js-app",children:"安装流程"}),"操作，那么您就是这样运行 Z-Wave JS 服务器的。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"选项 2：Z-Wave JS UI Docker 容器"})}),`
`,(0,i.jsxs)(s.p,{children:["如果您正在运行 Home Assistant Container，这是推荐的方法。请参阅 ",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/zwave-js-ui//#/getting-started/quick-start",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS UI 文档"}),"了解操作说明。"]}),`
`,(0,i.jsxs)(s.p,{children:["此方法提供与 Z-Wave JS UI 应用相同的服务器应用程序和 UI。安装 Docker 镜像后，请确保在",(0,i.jsx)(s.strong,{children:"设置"}),"页面的 ",(0,i.jsx)(s.strong,{children:"Home Assistant"})," 部分中启用 ",(0,i.jsx)(s.strong,{children:"WS Server"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"选项 3：自行运行 Z-Wave JS 服务器"})}),`
`,(0,i.jsxs)(s.p,{children:["这被视为更复杂的使用场景。在这种情况下，您直接运行 Z-Wave JS Server 或 Z-Wave JS UI NodeJS 应用程序。安装和维护超出了本文档的范围。有关信息，请参阅 ",(0,i.jsx)(s.a,{href:"https://github.com/zwave-js/zwave-js-server",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 服务器"}),"或 ",(0,i.jsx)(s.a,{href:"https://github.com/zwave-js/zwave-js-ui/",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS UI"})," GitHub 仓库。"]}),`
`,(0,i.jsx)(a.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
`,(0,i.jsx)(s.a,{href:"/home-assistant/docs/z-wave/controllers/index.html",children:"受支持的 Z-Wave 适配器"}),"。Z-Wave 适配器应连接到与 Z-Wave JS 服务器运行所在相同的主机。在 Z-Wave JS 服务器的配置中，您需要提供此适配器的路径。建议使用适配器路径的 ",(0,i.jsx)(s.code,{children:"/dev/serial-by-id/yourdevice"})," 版本，以确保路径在重启后不会改变。最常见的已知路径是 ",(0,i.jsx)(s.code,{children:"/dev/serial/by-id/usb-0658_0200-if00"}),"。"]})}),`
`,(0,i.jsxs)(a.P,{type:"note",title:"Note",children:[(0,i.jsxs)(s.p,{children:[`
`,(0,i.jsx)(s.strong,{children:"网络密钥"}),"用于安全地连接到兼容设备。网络密钥由 32 个十六进制字符组成，例如 ",(0,i.jsx)(s.code,{children:"2232666D100F795E5BB17F0A1BB7A146"}),"（请勿使用此密钥，请随机选择一个）。没有网络密钥，启用了安全功能的设备将无法安全添加，也无法正常工作。您必须在 Z-Wave JS Server 的配置部分提供这些网络密钥。"]}),(0,i.jsx)(s.p,{children:"对于新安装，Z-Wave JS 应用会自动为您生成唯一的默认密钥。"}),(0,i.jsx)(s.p,{children:"请务必将这些密钥的备份保存在安全的地方。您需要输入相同的密钥才能访问安全配对的设备。"})]}),`
`,(0,i.jsxs)(s.h3,{id:"在-home-assistant-中安装和配置-z-wave-集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中安装和配置-z-wave-集成",children:"#"}),"在 Home Assistant 中安装和配置 Z-Wave 集成"]}),`
`,(0,i.jsx)(s.p,{children:"一旦您的 Z-Wave JS 服务器启动并运行，您需要在 Home Assistant 中安装并配置该集成（如上所述）。"}),`
`,(0,i.jsxs)(s.p,{children:["如果您运行的是 Home Assistant Operating System，会出现一个对话框询问您是否要使用 Z-Wave JS 应用。如果您以任何其他方式运行 Z-Wave JS 服务器（包括使用 Z-Wave JS UI 应用），则必须取消勾选",(0,i.jsx)(s.strong,{children:"使用 Z-Wave JS 应用"}),"复选框。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您没有运行 Home Assistant OS，或者您取消了该复选框，系统会要求您输入 WebSocket URL（默认为 ws://localhost:3000）。在此处填写正确的（Docker）IP/主机名非常重要。例如，对于 Z-Wave JS UI 应用，这是 ",(0,i.jsx)(s.code,{children:"ws://a0d7b954-zwavejs2mqtt:3000"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"常见问题支持的设备和命令类",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题支持的设备和命令类",children:"#"}),"常见问题：支持的设备和命令类"]}),`
`,(0,i.jsxs)(s.p,{children:["有关支持的设备列表，请参阅 ",(0,i.jsx)(s.a,{href:"https://devices.zwave-js.io/",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 设备数据库"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["虽然已支持大多数常见设备，但某些命令类（Command Class）尚未在 Z-Wave JS 中（完全）实现。您可以在",(0,i.jsx)(s.a,{href:"https://github.com/zwave-js/node-zwave-js/issues/6",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"跟踪其状态。"]}),`
`,(0,i.jsxs)(s.p,{children:["您还可以在本页末尾查看 Home Assistant 会响应查询的 Z-Wave ",(0,i.jsx)(s.a,{href:"#z-wave-command-classes-home-assistant-responds-to-when-queried",children:"命令类列表"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["您还可以在",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant-libs/zwave-js-server-python/issues/56",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"跟踪 Z-Wave 集成的路线图。"]}),`
`,(0,i.jsxs)(s.h2,{id:"faq安装与配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq安装与配置",children:"#"}),"FAQ：安装与配置"]}),`
`,(0,i.jsxs)(s.h3,{id:"我应该购买哪款-z-wave-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我应该购买哪款-z-wave-适配器",children:"#"}),"我应该购买哪款 Z-Wave 适配器？"]}),`
`,(0,i.jsxs)(s.p,{children:["关于推荐的适配器，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/z-wave/controllers/index.html",children:"Z-Wave 适配器"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"为什么我没有被自动提示安装-z-wave",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么我没有被自动提示安装-z-wave",children:"#"}),"为什么我（没有）被自动提示安装 Z-Wave？"]}),`
`,(0,i.jsxs)(s.p,{children:["某些 Z-Wave 适配器可以被自动发现，这可以简化 Z-Wave 的设置过程。以下设备已经过发现功能测试，可提供快速设置体验；但是，这些",(0,i.jsx)(s.strong,{children:"并非"})," Z-Wave 支持的全部设备："]}),`






























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"设备"}),(0,i.jsx)(s.th,{children:"标识符"}),(0,i.jsx)(s.th,{children:"供应商"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Aeotec Z-Stick Gen5+"}),(0,i.jsx)(s.td,{children:"0658:0200"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.a,{href:"https://aeotec.com/products/aeotec-z-stick-gen5/",rel:"noopener noreferrer",target:"_blank",children:"https://aeotec.com/products/aeotec-z-stick-gen5/"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Nortek HUSBZB-1"}),(0,i.jsx)(s.td,{children:"10C4:8A2A"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.a,{href:"https://www.nortekcontrol.com/products/2gig/husbzb-1-gocontrol-quickstick-combo/",rel:"noopener noreferrer",target:"_blank",children:"https://www.nortekcontrol.com/products/2gig/husbzb-1-gocontrol-quickstick-combo/"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Zooz ZST10"}),(0,i.jsx)(s.td,{children:"10C4:EA60"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.a,{href:"https://www.getzooz.com/zooz-zst10-s2-stick/",rel:"noopener noreferrer",target:"_blank",children:"https://www.getzooz.com/zooz-zst10-s2-stick/"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Z-WaveMe UZB"}),(0,i.jsx)(s.td,{children:"0658:0200"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.a,{href:"https://z-wave.me/products/uzb/",rel:"noopener noreferrer",target:"_blank",children:"https://z-wave.me/products/uzb/"})})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"其他设备也可能可被发现，但上表仅列出了已确认可被发现的设备。"}),`
`,(0,i.jsxs)(s.h3,{id:"zwavejs2mqtt-或-z-wave-js-to-mqtt-应用怎么了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zwavejs2mqtt-或-z-wave-js-to-mqtt-应用怎么了",children:"#"}),"Zwavejs2Mqtt 或 Z-Wave JS to MQTT 应用怎么了？"]}),`
`,(0,i.jsx)(s.p,{children:"Zwavejs2Mqtt 于 2022 年 9 月更名为 Z-Wave JS UI。两者是同义词，功能上没有任何区别。"}),`
`,(0,i.jsxs)(s.h3,{id:"z-wave-js-ui-应用怎么了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-js-ui-应用怎么了",children:"#"}),"Z-Wave JS UI 应用怎么了？"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Z-Wave JS UI"})," 应用正在被逐步淘汰，因为其功能丰富的 UI 现已包含在 ",(0,i.jsx)(s.strong,{children:"Z-Wave JS"})," 应用中。",(0,i.jsx)(s.strong,{children:"Z-Wave JS UI"})," 应用仍将在一段时间内继续获得支持，但建议用户切换到 ",(0,i.jsx)(s.strong,{children:"Z-Wave JS"})," 应用。"]}),`
`,(0,i.jsxs)(s.h3,{id:"在-z-wave-js-应用中哪里可以查看安全密钥",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-z-wave-js-应用中哪里可以查看安全密钥",children:"#"}),"在 Z-Wave JS 应用中哪里可以查看安全密钥？"]}),`
`,(0,i.jsxs)(s.p,{children:["完成 Z-Wave 适配器的初始设置后，您可以在 Z-Wave JS 应用中查看安全密钥。前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > Z-Wave JS in your Home Assistant instance."})})," 并打开 ",(0,i.jsx)(s.strong,{children:"Configuration"}),"（配置）选项卡。现在您可以看到三个 S2 密钥和 S0 密钥。网络安全密钥是一项旧版配置设置，与 S0 密钥相同。"]}),`
`,(0,i.jsxs)(s.h2,{id:"faq故障排除主题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq故障排除主题",children:"#"}),"FAQ：故障排除主题"]}),`
`,(0,i.jsxs)(s.h3,{id:"我遇到了问题首先该做什么",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我遇到了问题首先该做什么",children:"#"}),"我遇到了问题，首先该做什么？"]}),`
`,(0,i.jsx)(s.p,{children:"_许多_已报告的问题都是由系统 USB 端口引起的射频干扰造成的。这可能表现为多种情况，包括设备完全无法入网、设备无法安全入网、传感器数值错误（数据包损坏）、设备控制延迟或无法控制设备。"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"建议所有用户使用 USB 延长线以防止此类干扰。"})," 在提交 issue 或在 Discord 上请求支持之前，请先尝试使用此类线缆。无论如何，这几乎总是我们会要求您采取的第一步故障排除措施。"]}),`
`,(0,i.jsx)(s.p,{children:"在确保您使用了延长线之后，请重建网络路由。"}),`
`,(0,i.jsx)(s.p,{children:"这两个步骤的组合可以解决许多已报告的困难。"}),`
`,(0,i.jsxs)(s.h3,{id:"我的-z-wave-适配器在设置过程中未被自动识别",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的-z-wave-适配器在设置过程中未被自动识别",children:"#"}),"我的 Z-Wave 适配器在设置过程中未被自动识别"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的 Z-Wave 适配器没有自动出现在 ",(0,i.jsx)(s.strong,{children:"Discovered"}),"（已发现）部分，请尝试手动添加："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`检查硬件：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保适配器已通电。"}),`
`,(0,i.jsx)(s.li,{children:"确保您使用的线缆支持数据传输，而不仅是供电。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zwave_js",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮，然后选择 ",(0,i.jsx)(s.strong,{children:"Z-Wave"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"按照屏幕上的说明完成设置。"}),`
`,(0,i.jsxs)(s.li,{children:["如果仍未被发现，请",(0,i.jsx)(s.a,{href:"#im-having-a-problem-what-to-do-first",children:"检查是否存在干扰"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"我有一个-aeotec-gen5-适配器但在我的-raspberry-pi4-上无法被检测到",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我有一个-aeotec-gen5-适配器但在我的-raspberry-pi4-上无法被检测到",children:"#"}),"我有一个 Aeotec Gen5 适配器，但在我的 Raspberry Pi 4 上无法被检测到？"]}),`
`,(0,i.jsx)(s.p,{children:"第一代 Gen5 适配器在插入 Pi 4（可能还有其他系统）时存在一个已知缺陷。Aeotec 发布了 Gen5+ 加密狗来修正此缺陷。Gen5 用户可以将适配器插入 USB 2.0 集线器来解决此问题。"}),`
`,(0,i.jsxs)(s.p,{children:["更详细的信息可以在这篇",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io/t/sticky-aeotec-z-stick-gen5-raspberry-pi4/218405",rel:"noopener noreferrer",target:"_blank",children:"社区帖子"}),"中找到，其中还介绍了一种无需集线器的硬件改装方法。"]}),`
`,(0,i.jsxs)(s.h3,{id:"我在-home-assistant-中没有看到为我的设备创建的任何实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我在-home-assistant-中没有看到为我的设备创建的任何实体",children:"#"}),"我在 Home Assistant 中没有看到为我的设备创建的任何实体"]}),`
`,(0,i.jsx)(s.p,{children:"只有在节点就绪（访谈完成）之后才会创建实体。另外请注意，某些设备（如按钮遥控器）不会创建任何实体，而只会在按下按钮时提供事件。请参阅事件部分，了解如何在自动化中处理这些事件。"}),`
`,(0,i.jsxs)(s.p,{children:["如果您确定您的设备应该有实体但看不到它们（即使在重启 Home Assistant Core 之后），请在 ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"GitHub issue 跟踪器"}),"上就您的问题创建一个 issue。"]}),`
`,(0,i.jsxs)(s.h3,{id:"如果我手动控制设备它不会在-home-assistant-中自动更新状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果我手动控制设备它不会在-home-assistant-中自动更新状态",children:"#"}),"如果我手动控制设备，它不会在 Home Assistant 中自动更新状态"]}),`
`,(0,i.jsx)(s.p,{children:"您的设备可能不会向适配器发送自动状态更新。虽然最好的建议是更新到较新的 Z-Wave Plus 设备，但也可以通过主动轮询（请求状态）来变通解决。"}),`
`,(0,i.jsx)(s.p,{children:"Z-Wave 不会定期自动轮询设备。轮询很快会导致网络拥塞，因此应非常谨慎地使用，并且只在必要时使用。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["我们提供了 ",(0,i.jsx)(s.code,{children:"zwave_js.refresh_value"})," 动作来手动轮询某个值，例如通过一个仅在同一房间有移动时才轮询该设备的自动化。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"Z-Wave JS 允许您按值配置定时轮询，您可以用它来保持某些值的更新。它还允许您在自动化中按需轮询单个值，如果可能的话，这应优先于盲目地一直轮询。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(a.P,{type:"warning",title:"Warning",children:(0,i.jsx)(s.p,{children:`
轮询只应作为最后的手段使用。您必须谨慎使用它，并接受其对网络的负面影响。Z-Wave 是一种速度非常低的网络，轮询请求很容易淹没您的网络并降低命令的执行速度。`})}),`
`,(0,i.jsxs)(s.h3,{id:"我的设备被识别为-unknown-manufacturer未知制造商和或某些功能在-z-wave-集成中无法使用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的设备被识别为-unknown-manufacturer未知制造商和或某些功能在-z-wave-集成中无法使用",children:"#"}),"我的设备被识别为 Unknown Manufacturer（未知制造商）和/或某些功能在 Z-Wave 集成中无法使用"]}),`
`,(0,i.jsx)(s.p,{children:"当您的设备尚未完成访谈时，此信息尚不存在。因此请确保您的设备至少完成过一次访谈。"}),`
`,(0,i.jsxs)(s.p,{children:["如果访谈已完成，则说明该设备在 Z-Wave JS 中还没有设备文件。与其他 Z-Wave 驱动程序不同，即使没有这样的文件，您的设备也很可能可以按预期工作。如果您的设备未得到完全支持，请考虑",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/config-files/contributing-files",rel:"noopener noreferrer",target:"_blank",children:"贡献设备配置文件"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"如何获取当前网络状态的转储",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何获取当前网络状态的转储",children:"#"}),"如何获取当前网络状态的转储？"]}),`
`,(0,i.jsx)(s.p,{children:"在尝试确定为什么某些功能未按预期工作，或在报告集成问题时，了解 Z-Wave JS 所看到的 Z-Wave 网络当前状态会很有帮助。要获取当前网络状态的转储，请按照以下步骤操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Z-Wave"})," 集成。然后，选择三点 [mdi:dots-vertical] 菜单。"]}),`
`,(0,i.jsxs)(s.li,{children:["从下拉菜单中，选择 ",(0,i.jsx)(s.strong,{children:"Download diagnostics"}),"（下载诊断信息）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"如何访问-z-wave-日志",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何访问-z-wave-日志",children:"#"}),"如何访问 Z-Wave 日志？"]}),`
`,(0,i.jsxs)(s.h4,{id:"从-ui-启用和禁用-z-wave-js-日志记录",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-ui-启用和禁用-z-wave-js-日志记录",children:"#"}),"从 UI 启用和禁用 Z-Wave JS 日志记录"]}),`
`,(0,i.jsx)(s.p,{children:"要启用 Z-Wave JS 日志记录："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 Z-Wave 集成面板：",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=zwave_js",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integration.svg",alt:"Open Integrations in your Home Assistant instance."})})]}),`
`,(0,i.jsxs)(s.li,{children:["在右上角，选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Enable debug logging"}),`（启用调试日志记录）。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"结果"}),"：集成、库以及可选的驱动程序（如果驱动程序日志级别尚未设置为 ",(0,i.jsx)(s.code,{children:"verbose"}),"、",(0,i.jsx)(s.code,{children:"debug"})," 或 ",(0,i.jsx)(s.code,{children:"silly"}),"）的日志级别将被设置为 ",(0,i.jsx)(s.code,{children:"debug"}),"，并且所有 Z-Wave JS 日志将被添加到 Home Assistant 日志中。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果您想更改日志级别，请在 Z-Wave 集成面板：",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=zwave_js",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integration.svg",alt:"Open Integrations in your Home Assistant instance."})}),` 上，选择齿轮图标 [mdi:cog-outline]。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Logs"}),"（日志）选项卡，然后选择日志级别。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"要禁用 Z-Wave JS 日志记录："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 Z-Wave 集成面板：",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=zwave_js",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integration.svg",alt:"Open Integrations in your Home Assistant instance."})})]}),`
`,(0,i.jsxs)(s.li,{children:["在右上角，选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Disable debug logging"}),`（禁用调试日志记录）。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"结果"}),"：集成、库和驱动程序的日志级别将被重置为其先前的值，并且 Home Assistant 前端会自动将在此期间生成的 Z-Wave 日志发送给您下载。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"在配置文件中或通过自动化启用和禁用-z-wave-js-日志记录",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在配置文件中或通过自动化启用和禁用-z-wave-js-日志记录",children:"#"}),"在配置文件中或通过自动化启用和禁用 Z-Wave JS 日志记录"]}),`
`,(0,i.jsxs)(s.p,{children:["要启用 Z-Wave JS 日志记录，请将 ",(0,i.jsx)(s.code,{children:"zwave_js_server"})," 的日志级别设置为 ",(0,i.jsx)(s.code,{children:"debug"}),"。这可以在 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 的 ",(0,i.jsx)(s.code,{children:"logger"})," 部分中完成，也可以使用 ",(0,i.jsx)(s.code,{children:"logger.set_level"})," 动作完成。当集成检测到日志级别已设置为 ",(0,i.jsx)(s.code,{children:"debug"})," 时，如果级别尚未是 ",(0,i.jsx)(s.code,{children:"verbose"}),"、",(0,i.jsx)(s.code,{children:"debug"})," 或 ",(0,i.jsx)(s.code,{children:"silly"}),"，它还会将 Z-Wave JS 日志设置为 ",(0,i.jsx)(s.code,{children:"debug"}),"，并将这些日志包含在 Home Assistant 日志中。Z-Wave JS 日志可以在日志记录器名称 ",(0,i.jsx)(s.code,{children:"zwave_js_server.server"})," 下找到。"]}),`
`,(0,i.jsxs)(s.p,{children:["要禁用 Z-Wave JS 日志记录，请将 ",(0,i.jsx)(s.code,{children:"zwave_js_server"})," 的日志级别设置为高于 ",(0,i.jsx)(s.code,{children:"debug"})," 的级别。这可以在 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 的 ",(0,i.jsx)(s.code,{children:"logger"})," 部分中完成，也可以使用 ",(0,i.jsx)(s.code,{children:"logger.set_level"})," 动作完成。Z-Wave JS 日志将不再包含在 Home Assistant 日志中，并且如果 Z-Wave JS 的日志级别是由集成更改的，它将自动恢复为其原始级别。"]}),`
`,(0,i.jsxs)(s.h2,{id:"不支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的功能",children:"#"}),"不支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"本节列出了 Z-Wave 中可用但 Home Assistant 目前不支持的功能。"}),`
`,(0,i.jsxs)(s.h3,{id:"将适配器设置为学习模式以接收网络信息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将适配器设置为学习模式以接收网络信息",children:"#"}),"将适配器设置为学习模式以接收网络信息"]}),`
`,(0,i.jsx)(s.p,{children:"在 Home Assistant 中，目前无法将 Z-Wave 控制器设置为学习模式以从另一个控制器接收网络信息。"}),`
`,(0,i.jsxs)(s.h3,{id:"使用经典入网将适配器加入移出现有网络",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用经典入网将适配器加入移出现有网络",children:"#"}),"使用",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/z-wave/index.html#classic-inclusion-versus-smartstart",children:"经典入网"}),"将适配器加入/移出现有网络"]}),`
`,(0,i.jsx)(s.p,{children:"管理空网络的 Z-Wave 控制器也可以加入另一个网络并在其中充当辅助控制器。但是，在 Home Assistant 中这是不可能的。Home Assistant 不允许 Z-Wave 控制器加入另一个网络，因为 Home Assistant 充当中央枢纽。"}),`
`,(0,i.jsxs)(s.h2,{id:"z-wave-关联组",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-关联组",children:"#"}),"Z-Wave 关联组"]}),`
`,(0,i.jsxs)(s.p,{children:["在 Home Assistant 中，仅实现了一个",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/z-wave/index.html#association-group",children:"关联组"}),"："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Group 1"}),"：这是一个仅包含一个设备的关联组。它在",(0,i.jsx)(s.a,{href:"#resetting-a-z-wave-adapter",children:"恢复出厂设置"}),"后使用，用于发送 ",(0,i.jsx)(s.strong,{children:"Device Reset Locally Notification"}),"（本地设备重置通知）。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当 Home Assistant ",(0,i.jsx)(s.a,{href:"#resetting-a-z-wave-adapter",children:"重置 Z-Wave 适配器"}),"时会使用此关联组。"]}),`
`,(0,i.jsx)(s.p,{children:"在正常情况下，无需将设备添加到此组。"}),`
`,(0,i.jsxs)(s.h2,{id:"通过-z-wave-进行识别",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-z-wave-进行识别",children:"#"}),"通过 Z-Wave 进行识别"]}),`
`,(0,i.jsxs)(s.p,{children:["其他 Z-Wave 设备可以通过发送以下 ",(0,i.jsx)(s.code,{children:"Indicator Set"})," Z-Wave 命令（所有字节均为十六进制）来指示 Home Assistant 实例识别自身："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"87010003500308500403500506"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"            ~~    ~~    ~~"})})]})})}),`
`,(0,i.jsxs)(s.p,{children:["带有 ",(0,i.jsx)(s.code,{children:"~"})," 下划线的字节也可以是任何其他值。"]}),`
`,(0,i.jsx)(s.p,{children:"收到此类命令时，Home Assistant 将在其侧边栏中显示一条通知，说明是哪个节点发送了该命令。"}),`
`,(0,i.jsxs)(s.h2,{id:"home-assistant-会响应查询的-z-wave-命令类",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-会响应查询的-z-wave-命令类",children:"#"}),"Home Assistant 会响应查询的 Z-Wave 命令类"]}),`
`,(0,i.jsx)(s.p,{children:"下表列出了命令类及其已实现的版本和所需的安全等级。这些是 Home Assistant 在被其他设备查询时会响应的命令类。"}),`































































































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"命令类"}),(0,i.jsx)(s.th,{children:"版本"}),(0,i.jsx)(s.th,{children:"安全等级"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Association"}),(0,i.jsx)(s.td,{children:"4"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Association Group Information"}),(0,i.jsx)(s.td,{children:"3"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CRC-16 Encapsulation"}),(0,i.jsx)(s.td,{children:"1"}),(0,i.jsx)(s.td,{children:"None"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Device Reset Locally"}),(0,i.jsx)(s.td,{children:"1"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Firmware Update Meta Data"}),(0,i.jsx)(s.td,{children:"8"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Inclusion Controller"}),(0,i.jsx)(s.td,{children:"1"}),(0,i.jsx)(s.td,{children:"None"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Indicator"}),(0,i.jsx)(s.td,{children:"4"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Manufacturer Specific"}),(0,i.jsx)(s.td,{children:"2"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Multi Channel Association"}),(0,i.jsx)(s.td,{children:"5"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Multi Command"}),(0,i.jsx)(s.td,{children:"1"}),(0,i.jsx)(s.td,{children:"None"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Power Level"}),(0,i.jsx)(s.td,{children:"1"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Security"}),(0,i.jsx)(s.td,{children:"1"}),(0,i.jsx)(s.td,{children:"None"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Security 2"}),(0,i.jsx)(s.td,{children:"1"}),(0,i.jsx)(s.td,{children:"None"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Supervision"}),(0,i.jsx)(s.td,{children:"2"}),(0,i.jsx)(s.td,{children:"None"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Transport Service"}),(0,i.jsx)(s.td,{children:"2"}),(0,i.jsx)(s.td,{children:"None"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Version"}),(0,i.jsx)(s.td,{children:"3"}),(0,i.jsx)(s.td,{children:"Highest granted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Z-Wave Plus Info"}),(0,i.jsx)(s.td,{children:"2"}),(0,i.jsx)(s.td,{children:"None"})]})]})]}),`
`,(0,i.jsx)(a.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
对于 Supervision 命令类的有效且受支持的命令，Home Assistant 和 Z-Wave JS 永远不会返回 "Working" 或 "Fail" 状态。`})}),`
`,(0,i.jsxs)(s.h2,{id:"从-home-assistant-中移除-z-wave-js",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除-z-wave-js",children:"#"}),"从 Home Assistant 中移除 Z-Wave JS"]}),`
`,(0,i.jsx)(s.p,{children:"这将从 Home Assistant 中移除所有已配对的 Z-Wave 设备及其实体、Z-Wave JS 应用以及 Z-Wave 集成。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除-z-wave-js-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除-z-wave-js-1",children:"#"}),"从 Home Assistant 中移除 Z-Wave JS"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/integrations/zwave_js/index.html#removing-a-device-from-the-current-z-wave-network",children:"将设备从您的 Z-Wave 网络中移除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"对加入您网络的每个设备都执行此操作，使其不再与适配器配对。"}),`
`,(0,i.jsx)(s.li,{children:"设备在与旧适配器保持配对状态时，无法添加到新适配器。"}),`
`,(0,i.jsxs)(s.li,{children:[`或者，您可以对每个设备恢复出厂设置。请参阅设备手册以了解具体操作方法。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"这通常需要在家中找到该设备并按下一个按钮。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`移除 Z-Wave 集成。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsx)(s.li,{children:"在集成条目旁边，选择三点 [mdi:dots-vertical] 菜单。"}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Delete"}),"（删除）。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`如果尚未自动删除，请移除 Z-Wave JS 应用。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > Z-Wave JS in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Uninstall"}),"（卸载）。"]}),`
`,(0,i.jsx)(s.li,{children:"决定是否同时删除与该应用相关的数据，还是保留它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`完成。Z-Wave JS 现已从您的 Home Assistant 服务器中完全移除。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您现在可以在新服务器上使用您的 Z-Wave 设备和适配器。"}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzwave_js.md"]={toc:[{id:"入门指南",text:"入门指南",depth:2},{id:"使用-z-wave-js-应用搭建-z-wave-服务器",text:"使用 Z-Wave JS 应用搭建 Z-Wave 服务器",depth:3},{id:"前提条件",text:"前提条件",depth:4},{id:"搭建-z-wave-服务器的步骤",text:"搭建 Z-Wave 服务器的步骤",depth:4},{id:"向-z-wave-网络添加新设备",text:"向 Z-Wave 网络添加新设备",depth:3},{id:"从当前-z-wave-网络中移除设备",text:"从当前 Z-Wave 网络中移除设备",depth:3},{id:"从外部-z-wave-网络中移除设备",text:"从外部 Z-Wave 网络中移除设备",depth:3},{id:"使用连接到-esphome-设备的-z-wave-适配器",text:"使用连接到 ESPHome 设备的 Z-Wave 适配器",depth:2},{id:"home-assistant-如何发现连接到-esphome-设备的适配器",text:"Home Assistant 如何发现连接到 ESPHome 设备的适配器",depth:3},{id:"前提条件-1",text:"前提条件",depth:3},{id:"设置连接到-esphome-设备的-z-wave-适配器",text:"设置连接到 ESPHome 设备的 Z-Wave 适配器",depth:3},{id:"z-wave-js-应用中的变化",text:"Z-Wave JS 应用中的变化",depth:3},{id:"将-z-wave-网络迁移到新适配器",text:"将 Z-Wave 网络迁移到新适配器",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"设备特定的前提条件",text:"设备特定的前提条件",depth:4},{id:"将-z-wave-网络迁移到新适配器的步骤",text:"将 Z-Wave 网络迁移到新适配器的步骤",depth:3},{id:"从-z-wave-js-ui-迁移到-z-wave-js-应用",text:"从 Z-Wave JS UI 迁移到 Z-Wave JS 应用",depth:2},{id:"前提条件-3",text:"前提条件",depth:3},{id:"安装必要的应用",text:"安装必要的应用",depth:3},{id:"从-z-wave-js-ui-下载备份",text:"从 Z-Wave JS UI 下载备份",depth:3},{id:"运行迁移脚本",text:"运行迁移脚本",depth:3},{id:"重新配置-z-wave-集成以使用-z-wave-js-应用",text:"重新配置 Z-Wave 集成以使用 Z-Wave JS 应用",depth:3},{id:"在-z-wave-js-应用中覆盖适配器的射频区域",text:"在 Z-Wave JS 应用中覆盖适配器的射频区域",depth:2},{id:"前提条件-4",text:"前提条件",depth:3},{id:"覆盖-z-wave-适配器的射频区域",text:"覆盖 Z-Wave 适配器的射频区域",depth:3},{id:"备份您的-z-wave-网络",text:"备份您的 Z-Wave 网络",depth:2},{id:"前提条件-5",text:"前提条件",depth:3},{id:"备份您的-z-wave-网络-1",text:"备份您的 Z-Wave 网络",depth:3},{id:"从备份恢复您的-z-wave-网络",text:"从备份恢复您的 Z-Wave 网络",depth:2},{id:"前提条件-6",text:"前提条件",depth:3},{id:"从备份恢复-z-wave-网络",text:"从备份恢复 Z-Wave 网络",depth:3},{id:"更新-z-wave-设备的固件",text:"更新 Z-Wave 设备的固件",depth:2},{id:"前提条件-7",text:"前提条件",depth:3},{id:"更新-z-wave-设备的固件-1",text:"更新 Z-Wave 设备的固件",depth:3},{id:"重置-z-wave-适配器",text:"重置 Z-Wave 适配器",depth:2},{id:"前提条件-8",text:"前提条件",depth:3},{id:"重置-z-wave-适配器-1",text:"重置 Z-Wave 适配器",depth:3},{id:"特殊的-z-wave-实体",text:"特殊的 Z-Wave 实体",depth:2},{id:"每个-z-wave-设备都可用的实体",text:"每个 Z-Wave 设备都可用的实体",depth:3},{id:"条件实体",text:"条件实体",depth:3},{id:"仅在-ui-中可用的功能",text:"仅在 UI 中可用的功能",depth:2},{id:"子设备",text:"子设备",depth:2},{id:"仅在-ui-中可用的功能-1",text:"仅在 UI 中可用的功能",depth:2},{id:"集成配置面板",text:"集成配置面板",depth:3},{id:"关于网络信息",text:"关于网络信息",depth:4},{id:"集成菜单",text:"集成菜单",depth:3},{id:"网络设备",text:"网络设备",depth:4},{id:"事件",text:"事件",depth:2},{id:"节点事件notification",text:"节点事件（Notification）",depth:3},{id:"通知命令类notification-command-class",text:"通知命令类（Notification Command Class）",depth:4},{id:"多级开关命令类multilevel-switch-command-class",text:"多级开关命令类（Multilevel Switch Command Class）",depth:4},{id:"入口控制命令类entry-control-command-class",text:"入口控制命令类（Entry Control Command Class）",depth:4},{id:"场景事件value-notification",text:"场景事件（Value Notification）",depth:3},{id:"值更新事件",text:"值更新事件",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"不使用-z-wave-js-应用设置-z-wave-服务器",text:"不使用 Z-Wave JS 应用设置 Z-Wave 服务器",depth:2},{id:"运行-z-wave-js-server",text:"运行 Z-Wave JS Server",depth:3},{id:"在-home-assistant-中安装和配置-z-wave-集成",text:"在 Home Assistant 中安装和配置 Z-Wave 集成",depth:3},{id:"常见问题支持的设备和命令类",text:"常见问题：支持的设备和命令类",depth:2},{id:"faq安装与配置",text:"FAQ：安装与配置",depth:2},{id:"我应该购买哪款-z-wave-适配器",text:"我应该购买哪款 Z-Wave 适配器？",depth:3},{id:"为什么我没有被自动提示安装-z-wave",text:"为什么我（没有）被自动提示安装 Z-Wave？",depth:3},{id:"zwavejs2mqtt-或-z-wave-js-to-mqtt-应用怎么了",text:"Zwavejs2Mqtt 或 Z-Wave JS to MQTT 应用怎么了？",depth:3},{id:"z-wave-js-ui-应用怎么了",text:"Z-Wave JS UI 应用怎么了？",depth:3},{id:"在-z-wave-js-应用中哪里可以查看安全密钥",text:"在 Z-Wave JS 应用中哪里可以查看安全密钥？",depth:3},{id:"faq故障排除主题",text:"FAQ：故障排除主题",depth:2},{id:"我遇到了问题首先该做什么",text:"我遇到了问题，首先该做什么？",depth:3},{id:"我的-z-wave-适配器在设置过程中未被自动识别",text:"我的 Z-Wave 适配器在设置过程中未被自动识别",depth:3},{id:"我有一个-aeotec-gen5-适配器但在我的-raspberry-pi4-上无法被检测到",text:"我有一个 Aeotec Gen5 适配器，但在我的 Raspberry Pi 4 上无法被检测到？",depth:3},{id:"我在-home-assistant-中没有看到为我的设备创建的任何实体",text:"我在 Home Assistant 中没有看到为我的设备创建的任何实体",depth:3},{id:"如果我手动控制设备它不会在-home-assistant-中自动更新状态",text:"如果我手动控制设备，它不会在 Home Assistant 中自动更新状态",depth:3},{id:"我的设备被识别为-unknown-manufacturer未知制造商和或某些功能在-z-wave-集成中无法使用",text:"我的设备被识别为 Unknown Manufacturer（未知制造商）和/或某些功能在 Z-Wave 集成中无法使用",depth:3},{id:"如何获取当前网络状态的转储",text:"如何获取当前网络状态的转储？",depth:3},{id:"如何访问-z-wave-日志",text:"如何访问 Z-Wave 日志？",depth:3},{id:"从-ui-启用和禁用-z-wave-js-日志记录",text:"从 UI 启用和禁用 Z-Wave JS 日志记录",depth:4},{id:"在配置文件中或通过自动化启用和禁用-z-wave-js-日志记录",text:"在配置文件中或通过自动化启用和禁用 Z-Wave JS 日志记录",depth:4},{id:"不支持的功能",text:"不支持的功能",depth:2},{id:"将适配器设置为学习模式以接收网络信息",text:"将适配器设置为学习模式以接收网络信息",depth:3},{id:"使用经典入网将适配器加入移出现有网络",text:"使用经典入网将适配器加入/移出现有网络",depth:3},{id:"z-wave-关联组",text:"Z-Wave 关联组",depth:2},{id:"通过-z-wave-进行识别",text:"通过 Z-Wave 进行识别",depth:2},{id:"home-assistant-会响应查询的-z-wave-命令类",text:"Home Assistant 会响应查询的 Z-Wave 命令类",depth:2},{id:"从-home-assistant-中移除-z-wave-js",text:"从 Home Assistant 中移除 Z-Wave JS",depth:2},{id:"从-home-assistant-中移除-z-wave-js-1",text:"从 Home Assistant 中移除 Z-Wave JS",depth:3}],title:"Z-Wave",headingTitle:"",frontmatter:{title:"Z-Wave",featured:!0,ha_release:2021.2,ha_domain:"zwave_js",related:[{docs:"/connectivity/z-wave/"},{title:"关于 Z-Wave"},{docs:"/connect/zwa-2"},{title:"Home Assistant Connect ZWA-2 Z-Wave 适配器"},{docs:"/docs/z-wave/controllers/"},{title:"其他 Z-Wave 适配器"}],ha_integration_type:"hub",ha_category:["Wireless protocols"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@home-assistant/z-wave"],ha_platforms:["binary_sensor","button","climate","cover","diagnostics","event","fan","humidifier","light","lock","number","select","sensor","siren","switch","update"],description:"关于如何通过 Z-Wave JS 将 Z-Wave 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何通过 Z-Wave JS 将 Z-Wave 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:t})}}]);