"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["t9o"],{TmZ(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"ibeacon-tracker",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ibeacon-tracker",children:"#"}),"iBeacon Tracker"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 iBeacon Tracker hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ibeacon",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ibeacon",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"iBeacon Tracker"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"iBeacon 是一种支持蓝牙的设备，通过广播标识符来宣告其位置。例如，附着在垃圾桶上的 iBeacon 可用于判断垃圾桶是在车库里还是在街上。Home Assistant 可以估算 iBeacon 设备与最近的蓝牙适配器之间的距离。"}),`
`,(0,n.jsxs)(s.p,{children:["一旦通过用户界面添加了该集成，并且 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成已启用且正常工作，iBeacon 设备就会在被发现时自动检测并添加。"]}),`
`,(0,n.jsx)(s.p,{children:"iBeacon 设备通过以下数据的组合进行跟踪："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"UUID（通用唯一标识符）是一个 128 位的标识符，同一物理位置的所有 iBeacon 通常设置为相同的值。"}),`
`,(0,n.jsx)(s.li,{children:"Major 是一个整数，用于区分具有相同 UUID 的 iBeacon。"}),`
`,(0,n.jsx)(s.li,{children:"Minor 是一个整数，用于区分具有相同 UUID 和 Major 值的 iBeacon。"}),`
`,(0,n.jsx)(s.li,{children:"MAC 地址（具有随机化 MAC 地址的设备除外）"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"建议按照类似以下的方案来设置您的 iBeacon："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"uuid=UUID major=1000 minor=1000 楼下前厅"}),`
`,(0,n.jsx)(s.li,{children:"uuid=UUID major=1000 minor=1001 楼下浴室"}),`
`,(0,n.jsx)(s.li,{children:"uuid=UUID major=2000 minor=1001 楼上主卧"}),`
`,(0,n.jsx)(s.li,{children:"uuid=UUID major=2000 minor=1002 楼上客卧"}),`
`,(0,n.jsx)(s.li,{children:"uuid=UUID major=3000 minor=1000 阁楼"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"不支持 Major 和 Minor 值不稳定的 iBeacon 设备。当系统从具有固定 MAC 地址的 iBeacon 设备上，针对同一 UUID 观察到十（10）个或更多不同的 Major 和 Minor 值时，会自动移除这些 Major 和 Minor 值不稳定的 iBeacon 设备。"}),`
`,(0,n.jsx)(s.p,{children:"为避免大量临时设备涌入您的系统，系统不会为不广播其名称的信标自动创建 iBeacon 设备。"}),`
`,(0,n.jsx)(s.p,{children:"要明确允许一组 UUID 即使设备名称为空也添加，请通过集成选项进行添加。"}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 iBeacon Tracker 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 iBeacon Tracker 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"将-ibeacon-视为离开",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-ibeacon-视为离开",children:"#"}),"将 iBeacon 视为“离开”"]}),`
`,(0,n.jsx)(s.p,{children:"由于系统设置和 iBeacon 固件等各种因素的影响，iBeacon 不会立即被标记为“离开”。这可能需要几分钟时间。"}),`
`,(0,n.jsxs)(s.h2,{id:"固定-mac-地址",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#固定-mac-地址",children:"#"}),"固定 MAC 地址"]}),`
`,(0,n.jsx)(s.p,{children:"具有固定 MAC 地址的 iBeacon 会为每个 UUID、Major、Minor 和 MAC 地址组合获得自己的一组实体，从而实现基于每个物理设备的距离和存在检测。在这种设置下，只要不超过五个设备，允许多个 iBeacon 广播相同的 UUID、Major 和 Minor 组合。"}),`
`,(0,n.jsxs)(s.h2,{id:"随机化-mac-地址",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#随机化-mac-地址",children:"#"}),"随机化 MAC 地址"]}),`
`,(0,n.jsx)(s.p,{children:"一旦集成发现相同的 UUID、Major 和 Minor 组合来自 10 个或更多 MAC 地址，具有随机化 MAC 地址的 iBeacon 将被合并为一组实体。这允许基于最后一次上报的数据进行距离和存在检测。使用随机化 MAC 地址时，只能有一个设备广播该唯一的 UUID、Major 和 Minor 组合。"}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"该集成默认会创建一个估算距离（Estimated Distance）传感器。此估算距离假设射频条件完美且 iBeacon 与蓝牙适配器之间有视线通路。估算距离通常仅有助于判断 iBeacon 是在适配器的紧邻范围、附近还是远处。如果系统有多个适配器，则由对 iBeacon 具有最佳 RSSI 值的适配器上报距离。由于这可能会变化，在考虑距离时务必检查 source 属性。"}),`
`,(0,n.jsx)(s.p,{children:"要让估算距离传感器正常工作，在大多数情况下，需要在供应商的应用程序中进行校准。将设备放置在距蓝牙适配器 1 米的视线范围内，读取以 dBm 为单位的信号强度，并将其填入设备应用程序的相应字段中。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知可正常工作的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知可正常工作的设备",children:"#"}),"已知可正常工作的设备"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://bluecharmbeacons.com/product/bluetooth-ble-ibeacon-bc-u1-multibeacon-usb-powered/",rel:"noopener noreferrer",target:"_blank",children:"Blue Charm Beacons BC-U1-USB-Powered-MultiBeacon"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://bluecharmbeacons.com/product/bluetooth-ble-multi-beacon-bc011/",rel:"noopener noreferrer",target:"_blank",children:"Blue Charm Beacons BC011-MultiBeacon"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://bluecharmbeacons.com/product/bluetooth-ble-ibeacon-bc021-multibeacon-with-button-trigger-and-motion-sensor/",rel:"noopener noreferrer",target:"_blank",children:"Blue Charm Beacons BC021-MultiBeacon"})}),`
`,(0,n.jsx)(s.li,{children:"Blue Charm Beacons BC037G-GeoPattern-iBeacon（已停产）"}),`
`,(0,n.jsx)(s.li,{children:"Blue Charm Beacons BC037S-SmoothPattern-iBeacon（已停产）"}),`
`,(0,n.jsx)(s.li,{children:"Blue Charm Beacons BC08-MultiBeacon（已停产）"}),`
`,(0,n.jsx)(s.li,{children:"Blue Charm Beacons BC037G-GeoPattern-iBeacon（已停产）"}),`
`,(0,n.jsx)(s.li,{children:"Blue Charm Beacons BC037S-SmoothPattern-iBeacon（已停产）"}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://elainnovation.com/en/catalogue/blue-slim-id-en/",rel:"noopener noreferrer",target:"_blank",children:"Blue SLIM ID"})}),`
`,(0,n.jsx)(s.li,{children:"DX-CP35：开箱即用。应用程序允许进行额外的配置更改"}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.feasycom.com/product/fsc-bp103b/",rel:"noopener noreferrer",target:"_blank",children:"Feasycom FSC-BP103B"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.feasycom.com/product/fsc-bp104d/",rel:"noopener noreferrer",target:"_blank",children:"Feasycom FSC-BP104D"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.feasycom.com/fsc-bp106",rel:"noopener noreferrer",target:"_blank",children:"Feasycom FSC-BP106"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.feasycom.com/product/fsc-bp108b/",rel:"noopener noreferrer",target:"_blank",children:"Feasycom FSC-BP108"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://mikrotik.com/product/tg_bt5_in",rel:"noopener noreferrer",target:"_blank",children:"MikroTik TG-BT5-IN"}),"（不支持角度或冲击等附加传感器）"]}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.aliexpress.com/item/32826502025.html",rel:"noopener noreferrer",target:"_blank",children:"NRF51822 iBeacon"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.aliexpress.com/item/1005003211033416.html",rel:"noopener noreferrer",target:"_blank",children:"NRF52810 iBeacon"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://pawscout.com/shop/pawscout-tag/",rel:"noopener noreferrer",target:"_blank",children:"Pawscout Tag"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://www.amazon.com/dp/B089MD5NP7",rel:"noopener noreferrer",target:"_blank",children:"SwiftFinder"}),"（需要先与手机配对，之后才会开始每分钟发送一次信号，否则它将保持休眠状态）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://teltonika-gps.com/products/accessories/sensors-beacons/eye",rel:"noopener noreferrer",target:"_blank",children:"Teltonika EYE Teltonika EYE Sensor"}),"（不支持加速度计、温度和湿度等附加传感器）"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The black trash can has left the building"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.black_trash_bin_estimated_distance"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "unavailable"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      hours"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      seconds"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.black_trash_bin_estimated_distance"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      hours"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      seconds"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The black trash can has left the building"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The black trash can has left the building"'})]})]})})})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fibeacon.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"将-ibeacon-视为离开",text:"将 iBeacon 视为“离开”",depth:2},{id:"固定-mac-地址",text:"固定 MAC 地址",depth:2},{id:"随机化-mac-地址",text:"随机化 MAC 地址",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"已知可正常工作的设备",text:"已知可正常工作的设备",depth:2},{id:"自动化示例",text:"自动化示例",depth:2}],title:"iBeacon Tracker",headingTitle:"iBeacon Tracker",frontmatter:{title:"iBeacon Tracker",ha_release:2022.1,ha_domain:"ibeacon",ha_integration_type:"hub",ha_category:["Trackers"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_platforms:["device_tracker","diagnostics","sensor"],description:"有关如何将 iBeacon 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 iBeacon 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);