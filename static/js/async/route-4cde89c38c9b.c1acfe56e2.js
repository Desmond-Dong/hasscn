"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["or"],{Vlv(i,e,s){s.N(e);var r=s.r("X1"),n=s.r("l");function t(i){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...i.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"improv-via-ble",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#improv-via-ble",children:"#"}),"Improv via BLE"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Improv via BLE"})," 集成 集成通过蓝牙将您的 Wi-Fi 网络名称和密码发送到 Wi-Fi 设备，使该设备能够加入您的 Wi-Fi 网络。它适用于支持开放 ",(0,r.jsx)(e.a,{href:"https://www.improv-wifi.com/ble/",rel:"noopener noreferrer",target:"_blank",children:"Improv via BLE"})," 标准的 Wi-Fi 设备，例如许多搭载 ESP32 芯片并运行 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 的设备。设备加入您的 Wi-Fi 网络后，将通过 Wi-Fi 与 Home Assistant 通信。"]}),`
`,(0,r.jsxs)(e.h2,{id:"improv-via-ble-设备与其他蓝牙设备的区别",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#improv-via-ble-设备与其他蓝牙设备的区别",children:"#"}),"Improv via BLE 设备与其他蓝牙设备的区别"]}),`
`,(0,r.jsx)(e.p,{children:"Improv via BLE 设备和其他蓝牙设备都使用蓝牙，但方式不同："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["Improv via BLE 设备是 Wi-Fi 设备。它们只使用一次蓝牙，用于接收您的 Wi-Fi 网络名称和密码。之后，它们通过 Wi-Fi 与 Home Assistant 通信，您需要使用它们各自的集成（例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"}),"）来添加它们。"]}),`
`,(0,r.jsxs)(e.li,{children:["其他蓝牙设备（例如 BLE 温度计或植物传感器）则始终通过蓝牙发送数据。它们不会加入您的 Wi-Fi 网络，也不使用 Improv via BLE。您需要使用它们各自的集成（例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/xiaomi_ble/index.html",children:"Xiaomi BLE"}),"）来添加它们。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果您的设备支持 Improv via BLE，在它尚未连接到 Wi-Fi 网络时，Home Assistant 会在",(0,r.jsx)(e.strong,{children:"已发现"}),"下将其显示为 ",(0,r.jsx)(e.strong,{children:"Improv via BLE"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["必须已设置并正常工作 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成，除非您使用伴侣（Companion）应用。"]}),`
`,(0,r.jsx)(e.li,{children:"该 Wi-Fi 设备支持 Improv via BLE，且尚未连接到 Wi-Fi 网络。"}),`
`,(0,r.jsxs)(e.li,{children:[`以下之一需在 Wi-Fi 设备的蓝牙范围内。它将您的 Wi-Fi 信息发送到设备：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 服务器的蓝牙适配器。"}),`
`,(0,r.jsxs)(e.li,{children:["支持主动连接的",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/bluetooth/index.html#remote-adapters-bluetooth-proxies",children:"蓝牙代理"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["Home Assistant 需要与 Wi-Fi 设备建立",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/bluetooth/index.html#connection",children:"连接"}),"才能发送您的 Wi-Fi 信息。ESPHome 蓝牙代理支持此功能。在 ESP32 设备上，主动连接默认开启。Shelly 和 SMLIGHT 代理仅监听蓝牙设备，因此无法使用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["您安装了 ",(0,r.jsx)(e.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 伴侣应用"}),`的手机，前提是该应用具有蓝牙访问权限。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在应用中，前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。手机发现的 Wi-Fi 设备会显示在",(0,r.jsx)(e.strong,{children:"已发现"}),"下，名称为 ",(0,r.jsx)(e.strong,{children:"Improv via BLE"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"当您在应用中开始设置时，应用会自行发送 Wi-Fi 信息，即使 Home Assistant 也发现了该设备。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`准备好您的 Wi-Fi 网络名称（SSID）和密码。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"大多数搭载 ESP32 芯片的设备只能连接 2.4 GHz Wi-Fi 网络。大多数路由器默认提供 2.4 GHz 网络。通常，它与 5 GHz 网络同名。通常情况下，您无需更改任何设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Improv via BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=improv_ble",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.p,{children:[`Improv via BLE 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 `,(0,r.jsx)(e.strong,{children:"已发现"}),"。然后您就可以立即进行设置。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果没有被自动发现，别担心！您可以设置一个
手动集成条目：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=improv_ble",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Improv via BLE"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果设备能够识别自身，会先打开一个菜单："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["要确认您正在设置的是哪台设备，请选择",(0,r.jsx)(e.strong,{children:"识别设备"}),"。设备会闪烁或发出蜂鸣声。选择",(0,r.jsx)(e.strong,{children:"提交"}),"以返回菜单。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["要继续，请选择",(0,r.jsx)(e.strong,{children:"将设备连接到 Wi-Fi 网络"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"SSID"})}),"：设备应加入的 Wi-Fi 网络的名称。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：该 Wi-Fi 网络的密码。如果网络没有密码，请留空。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果设备要求授权，请按下设备上的授权按钮。详情请参阅设备手册。"}),`
`,(0,r.jsxs)(e.p,{children:["设备加入您的 Wi-Fi 网络后，请使用该设备对应的集成将其添加到 Home Assistant。例如，对于运行 ESPHome 的设备，会立即打开",(0,r.jsx)(e.strong,{children:"已发现的 ESPHome 设备"}),"。要添加该设备，请选择",(0,r.jsx)(e.strong,{children:"提交"}),"。其他设备会显示在",(0,r.jsx)(e.strong,{children:"已发现"}),"下，并带有它们各自的集成，或显示其设置说明的链接。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`Improv via BLE 只将您的 Wi-Fi 信息发送到 Wi-Fi 设备。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"它不会将 Wi-Fi 设备添加到 Home Assistant，也不会出现在您的集成列表中。"}),`
`,(0,r.jsxs)(e.li,{children:["您需要使用 Wi-Fi 设备自身的集成来添加它，例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"Improv via BLE 仅适用于尚未连接到 Wi-Fi 网络的 Wi-Fi 设备。"}),`
`,(0,r.jsxs)(e.li,{children:["如果 Improv via BLE 使用蓝牙代理，该代理必须支持",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/bluetooth/index.html#connection",children:"主动连接"}),"，例如 ESPHome 代理。Shelly 和 SMLIGHT 代理无法建立连接。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"Wi-Fi 设备无法加入您的 Wi-Fi 网络"}),`
`,(0,r.jsxs)(e.h3,{id:"症状设备无法连接到-wi-fi-网络",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备无法连接到-wi-fi-网络",children:"#"}),"症状：“设备无法连接到 Wi-Fi 网络”"]}),`
`,(0,r.jsx)(e.p,{children:"输入您的 Wi-Fi 信息后，表单显示消息“设备无法连接到 Wi-Fi 网络。请检查 SSID 和密码是否正确，然后重试。”"}),`
`,(0,r.jsxs)(e.h4,{id:"描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Wi-Fi 设备收到了您的 Wi-Fi 信息，但无法使用这些信息加入您的 Wi-Fi 网络。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["检查 ",(0,r.jsx)(e.strong,{children:"SSID"})," 是否与您的 Wi-Fi 网络名称完全一致，包括大小写字母。"]}),`
`,(0,r.jsxs)(e.li,{children:["检查",(0,r.jsx)(e.strong,{children:"密码"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"确保您的路由器提供 2.4 GHz Wi-Fi 网络。大多数搭载 ESP32 芯片的设备只能连接 2.4 GHz Wi-Fi 网络。"}),`
`,(0,r.jsx)(e.li,{children:"确保 Wi-Fi 设备在您的 Wi-Fi 网络覆盖范围内。"}),`
`,(0,r.jsxs)(e.li,{children:["重新输入您的 Wi-Fi 信息，然后选择",(0,r.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"设置停止，并显示 Wi-Fi 设备已连接的消息"}),`
`,(0,r.jsxs)(e.h3,{id:"症状设备已连接到-wi-fi或已无法连接到-wi-fi",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备已连接到-wi-fi或已无法连接到-wi-fi",children:"#"}),"症状：“设备已连接到 Wi-Fi，或已无法连接到 Wi-Fi”"]}),`
`,(0,r.jsx)(e.p,{children:"在设置过程中，停止并显示消息“设备已连接到 Wi-Fi，或已无法连接到 Wi-Fi。如果您想将其连接到其他网络，请先尝试将其恢复出厂设置。”"}),`
`,(0,r.jsxs)(e.h4,{id:"描述-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Wi-Fi 设备不再通过蓝牙接受 Wi-Fi 信息。通常这是因为它已连接到 Wi-Fi 网络。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果 Wi-Fi 设备已在您的 Wi-Fi 网络上，则无需使用 Improv via BLE。请使用设备自身的集成添加它，例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"要将 Wi-Fi 设备连接到其他 Wi-Fi 网络，请先将其恢复出厂设置。具体步骤请参阅设备手册。然后重新进行设置。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"设置停止，并显示 Failed to connect 消息"}),`
`,(0,r.jsxs)(e.h3,{id:"症状failed-to-connect",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状failed-to-connect",children:"#"}),"症状：“Failed to connect”"]}),`
`,(0,r.jsx)(e.p,{children:"在设置过程中，停止并显示消息“Failed to connect”。"}),`
`,(0,r.jsxs)(e.h4,{id:"描述-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 无法与 Wi-Fi 设备建立蓝牙连接。要发送您的 Wi-Fi 信息，Home Assistant 需要与设备建立连接。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"将 Wi-Fi 设备移近您的 Home Assistant 服务器，或移近 ESPHome 蓝牙代理。"}),`
`,(0,r.jsxs)(e.li,{children:["如果范围内唯一的蓝牙代理是 Shelly 或 SMLIGHT 代理，请使用其他方式发送 Wi-Fi 信息。这些代理无法建立连接。有关选项，请参阅",(0,r.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"然后，重新开始设置。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"Wi-Fi 设备一直显示在已发现下"}),`
`,(0,r.jsxs)(e.h3,{id:"症状同一台-improv-via-ble-设备一直显示在已发现下",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状同一台-improv-via-ble-设备一直显示在已发现下",children:"#"}),"症状：同一台 Improv via BLE 设备一直显示在",(0,r.jsx)(e.strong,{children:"已发现"}),"下"]}),`
`,(0,r.jsxs)(e.p,{children:["一台 Wi-Fi 设备一直显示在",(0,r.jsx)(e.strong,{children:"已发现"}),"下，名称为 ",(0,r.jsx)(e.strong,{children:"Improv via BLE"}),"，即使重启 Home Assistant 后也是如此，而您并不想设置它。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["该 Wi-Fi 设备未连接到 Wi-Fi 网络，因此它不断通过蓝牙广播自己支持 Improv via BLE。例如，它可能是一台备用设备、蓝牙范围内邻居的设备，或丢失了 Wi-Fi 网络的设备。一旦设备连接到 Wi-Fi，它就会自行停止显示在",(0,r.jsx)(e.strong,{children:"已发现"}),"下。"]}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"已发现"}),"下，在 Wi-Fi 设备的卡片上，选择",(0,r.jsx)(e.strong,{children:"忽略"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：Home Assistant 不再在",(0,r.jsx)(e.strong,{children:"已发现"}),"下显示该设备。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"无需移除任何内容。Improv via BLE 不会在您的集成列表中保留条目，因为它只是将您的 Wi-Fi 信息发送到 Wi-Fi 设备。"}),`
`,(0,r.jsxs)(e.p,{children:["要移除通过 Improv via BLE 设置的 Wi-Fi 设备，请从其自身的集成中移除它，例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"}),"。"]})]})}function h(){let i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...i.components};return e?(0,r.jsx)(e,{...i,children:(0,r.jsx)(t,{...i})}):t(i)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fimprov_ble.md"]={toc:[{id:"improv-via-ble-设备与其他蓝牙设备的区别",text:"Improv via BLE 设备与其他蓝牙设备的区别",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设备无法连接到-wi-fi-网络",text:"症状：“设备无法连接到 Wi-Fi 网络”",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状设备已连接到-wi-fi或已无法连接到-wi-fi",text:"症状：“设备已连接到 Wi-Fi，或已无法连接到 Wi-Fi”",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状failed-to-connect",text:"症状：“Failed to connect”",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状同一台-improv-via-ble-设备一直显示在已发现下",text:"症状：同一台 Improv via BLE 设备一直显示在**已发现**下",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2}],title:"Improv via BLE",headingTitle:"Improv via BLE",frontmatter:{title:"Improv via BLE",ha_release:2023.11,ha_domain:"improv_ble",ha_integration_type:"device",ha_category:["Boards & hardware interfaces"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@emontnemery"],description:"通过蓝牙将您的 Wi-Fi 信息发送到支持 Improv 的 Wi-Fi 设备（例如运行 ESPHome 的 ESP32 设备），使其加入您的 Wi-Fi 网络。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过蓝牙将您的 Wi-Fi 信息发送到支持 Improv 的 Wi-Fi 设备（例如运行 ESPHome 的 ESP32 设备），使其加入您的 Wi-Fi 网络。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(e,{},{default:h})}}]);