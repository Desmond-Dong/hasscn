"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ydg"],{ae(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",code:"code",h1:"h1",img:"img",li:"li",p:"p",pre:"pre",span:"span",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"串口模拟传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串口模拟传感器",children:"#"}),"串口模拟传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["这篇博文介绍如何为 Home Assistant 构建一个超级简单的模拟传感器。物理传感器将通过其虚拟串口发送数据，因为它将通过 USB 连接。这个概念类似于 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/temper.html",children:"TEMPer USB"})," 设备。连接到微控制器上的传感器可以是任何输出模拟信号的传感器，从亮度到土壤湿度再到温度都可以。"]}),`
`,(0,n.jsxs)(e.p,{children:["微控制器只会传输模拟输入引脚的电压值，该值介于 0 到 1024 之间。Home Assistant 将使用新的 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/serial.html",children:(0,n.jsx)(e.code,{children:"serial"})})," 传感器平台来读取数据，并执行操作将原始读数转换为真实的测量值。这意味着，如果您更换了所连接的传感器类型，无需调整微控制器的代码。"]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/blog/2017-10-analog-sensor/analog-sensor.png"}),`
  组装好的传感器
`]}),`
`,`
`,(0,n.jsx)(e.p,{children:"本教程所需的所有零件从中国购买不到 2 欧元或 2 美元。我将使用以下物品，它们在我的工具箱里已经备有："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"http://digistump.com/category/1",rel:"noopener noreferrer",target:"_blank",children:"Digispark USB 开发板"})}),`
`,(0,n.jsxs)(e.li,{children:["温度传感器 ",(0,n.jsx)(e.a,{href:"http://www.analog.com/media/en/technical-documentation/data-sheets/TMP35_36_37.pdf",rel:"noopener noreferrer",target:"_blank",children:"TMP36"}),"（或任何其他输出模拟信号的传感器）"]}),`
`,(0,n.jsx)(e.li,{children:"连接线（如果您不想将传感器直接连接到开发板上）"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"接线很简单。"}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"传感器"}),(0,n.jsx)(e.th,{children:"Digispark"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"GND"}),(0,n.jsx)(e.td,{children:"GND"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"VCC"}),(0,n.jsx)(e.td,{children:"5V"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"VOUT"}),(0,n.jsx)(e.td,{children:"P4"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"还有其他相同尺寸的开发板可供选择，比如搭载性能强大得多的 Mega32U4 芯片的开发板。不过，只要调整下面提供的代码，它同样适用于 Arduino 系列的开发板。"}),`
`,(0,n.jsxs)(e.p,{children:["这个草图（sketch）非常简单。我们将每 5 秒向虚拟",(0,n.jsx)(e.a,{href:"https://digistump.com/wiki/digispark/tutorials/digicdc",rel:"noopener noreferrer",target:"_blank",children:"串口输出"}),"发送一次读数。不需要任何逻辑。一个小小的加分项是，板载 LED 会闪烁，作为开发板正常工作的指示。将代码",(0,n.jsx)(e.a,{href:"https://digistump.com/wiki/digispark",rel:"noopener noreferrer",target:"_blank",children:"上传"}),"到您的 Digispark 开发板。请记住，上传过程与 Arduino 或 ESP8266 开发板不同。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <DigiCDC.h>"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" LED_PIN"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" INPUT_PIN"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Physical pin P4 is analog input 2"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  SerialUSB"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"begin"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  pinMode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(LED_PIN"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" OUTPUT);"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" (SerialUSB"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"available"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"()) {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    digitalWrite"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(LED_PIN"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" HIGH);"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    SerialUSB"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"delay"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"250"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    int"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" reading "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" analogRead"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(INPUT_PIN);"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    SerialUSB"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(reading);"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    digitalWrite"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(LED_PIN"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" LOW);"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    SerialUSB"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"delay"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"5000"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["要让它适用于其他开发板，只需使用 ",(0,n.jsx)(e.a,{href:"https://www.arduino.cc/en/Reference/Serial",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.code,{children:"Serial.begin(115200);"})})," 和 ",(0,n.jsx)(e.a,{href:"https://www.arduino.cc/en/Serial/Println",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.code,{children:"Serial.println(reading);"})}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您使用 ",(0,n.jsx)(e.code,{children:"minicom"})," 之类的工具连接到系统的串口 ",(0,n.jsx)(e.code,{children:"/dev/ttyACM0"}),"，就能获取到数据。要在 Home Assistant 中使用该传感器，需要设置 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/serial.html",children:(0,n.jsx)(e.code,{children:"serial"})})," 传感器平台。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" serial"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" /dev/ttyACM0"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["物理传感器读取引脚的当前电压。",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/template.html",children:"模板传感器（template sensor）"}),"获取该读数并将其转换为测量值。传感器单元的数据手册中通常包含相关计算的详细信息。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sensors"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      temperature"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        friendly_name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Temperature"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        unit_of_measurement"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "°C"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        value_template"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ (((states('sensor.serial_sensor') | float * 5 / 1024 ) - 0.5) * 100) | round(1) }}\""})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"如果您不想在前端看到原始数据，可以将串口传感器隐藏起来，这样就大功告成了。使用 Digispark 的整套方案并不十分可靠，因为它没有硬件 USB 支持。作为演示用途，只要您的自动化规则不依赖它，这个传感器就能以极小的成本完成它该做的工作。"})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2017-10-23-simple-analog-sensor.md"]={toc:[],title:"串口模拟传感器",headingTitle:"串口模拟传感器",frontmatter:{title:"串口模拟传感器",description:"在 Home Assistant 中使用 Digispark。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"在 Home Assistant 中使用 Digispark。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:o})}}]);