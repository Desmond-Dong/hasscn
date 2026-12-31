"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zop"],{T5(e,s,t){t.N(s);var n=t.r("X1"),r=t.r("l");function i(e){let s={a:"a",code:"code",div:"div",h1:"h1",h2:"h2","iconify-icon":"iconify-icon",img:"img",li:"li",ol:"ol",p:"p",path:"path",pre:"pre",span:"span",strong:"strong",svg:"svg",ul:"ul",...r.R(),...e.components},t=s["iconify-icon"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"教程添加你的第一个集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#教程添加你的第一个集成",children:"#"}),"教程：添加你的第一个集成"]}),`
`,(0,n.jsx)(s.p,{children:"In this tutorial, you add your first integration. Integrations connect Home Assistant to your devices and services. Home Assistant works with devices and services from over a thousand brands, and you add most of them from the user interface in a few steps."}),`
`,(0,n.jsxs)(s.h2,{id:"what-you-will-build",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-you-will-build",children:"#"}),"What you will build"]}),`
`,(0,n.jsxs)(s.p,{children:["You add the ",(0,n.jsx)(s.strong,{children:"Workday"})," integration. It tells Home Assistant whether a day is a workday, a day off, or a holiday in your country. You don't need a smart device for it."]}),`
`,(0,n.jsxs)(s.p,{children:["At the end, you have a Workday sensor that shows whether tomorrow is a workday. In the ",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"next tutorial"}),", you use this sensor in an automation."]}),`
`,(0,n.jsx)(s.p,{children:"Along the way, you learn the following:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"How to add an integration."}),`
`,(0,n.jsx)(s.li,{children:"Where to find the page of an integration, and the entities that it provides."}),`
`,(0,n.jsx)(s.li,{children:"How to rename an integration entry."}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["You have ",(0,n.jsx)(s.a,{href:"/home-assistant/installation/index.html",children:"installed Home Assistant"})," and completed the ",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/onboarding/index.html",children:"onboarding"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"step-1-add-the-workday-integration",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-1-add-the-workday-integration",children:"#"}),"Step 1: Add the Workday integration"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["Go to ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Result: The ",(0,n.jsx)(s.strong,{children:"Integrations"})," page shows the integrations that you have. Home Assistant added some of them for you."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["In the bottom-right corner, select ",(0,n.jsx)(s.strong,{children:"Add integration"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Result: The ",(0,n.jsx)(s.strong,{children:"Add device or integration"})," dialog opens."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["In the search field, enter ",(0,n.jsx)(s.code,{children:"workday"})," and select ",(0,n.jsx)(s.strong,{children:"Workday"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Under ",(0,n.jsx)(s.strong,{children:"Country"}),", select your country, then select ",(0,n.jsx)(s.strong,{children:"Submit"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Workday uses the country to find your public holidays."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["Check the options, then select ",(0,n.jsx)(s.strong,{children:"Submit"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Days to include"})," lists the days that you work, Monday to Friday. For example, if you don't work on Mondays, remove Monday."]}),`
`,(0,n.jsxs)(s.li,{children:["Set ",(0,n.jsx)(s.strong,{children:"Offset"})," to ",(0,n.jsx)(s.code,{children:"1"}),". The sensor then shows whether tomorrow is a workday. You need this for the automation tutorial."]}),`
`,(0,n.jsxs)(s.li,{children:["To add the holidays of your region, open ",(0,n.jsx)(s.strong,{children:"Country settings"})," and select your region under ",(0,n.jsx)(s.strong,{children:"Subdivision of country"}),"."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["In the ",(0,n.jsx)(s.strong,{children:"Name and assign"})," dialog, select ",(0,n.jsx)(s.strong,{children:"Skip and finish"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["You can add Workday to an area here, but you don't need to. Workday isn't tied to a room. If you select an area, the button changes to ",(0,n.jsx)(s.strong,{children:"Finish"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Result: ",(0,n.jsx)(s.strong,{children:"Workday"})," is in the list on the ",(0,n.jsx)(s.strong,{children:"Integrations"})," page."]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"step-2-find-the-workday-entities",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-2-find-the-workday-entities",children:"#"}),"Step 2: Find the Workday entities"]}),`
`,(0,n.jsx)(s.p,{children:"Each integration has its own page. It lists the entries of the integration, and what each entry provides."}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["On the ",(0,n.jsx)(s.strong,{children:"Integrations"})," page, select ",(0,n.jsx)(s.strong,{children:"Workday"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Result: The integration page opens. It lists your Workday entry, named after your country and region. For example, the entry is named ",(0,n.jsx)(s.strong,{children:"Workday Sensor US"}),", or ",(0,n.jsx)(s.strong,{children:"Workday Sensor US CA"})," if you selected a region."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["On the entry, select ",(0,n.jsx)(s.strong,{children:"1 service"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`Result: The service page opens. It shows the following:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"The two entities of Workday. One is a binary sensor that shows whether tomorrow is a workday, and the other is a calendar."}),`
`,(0,n.jsx)(s.li,{children:"The automations, scripts, and scenes that use the service."}),`
`,(0,n.jsx)(s.li,{children:"The activity of the service, like changes and updates."}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"step-3-rename-the-workday-entry",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-3-rename-the-workday-entry",children:"#"}),"Step 3: Rename the Workday entry"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"Go back to the Workday integration page."}),`
`,(0,n.jsxs)(s.li,{children:["On the entry, select ",(0,n.jsx)(s.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"Rename"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Enter a new name, for example ",(0,n.jsx)(s.code,{children:"Workday"}),", then select ",(0,n.jsx)(s.strong,{children:"OK"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Result: The entry shows the new name."}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"step-4-check-the-workday-sensor",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-4-check-the-workday-sensor",children:"#"}),"Step 4: Check the Workday sensor"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["On the entry, select ",(0,n.jsx)(s.strong,{children:"1 service"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Under ",(0,n.jsx)(s.strong,{children:"Sensors"}),`, select the binary sensor.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Result: The sensor shows ",(0,n.jsx)(s.strong,{children:"On"})," if tomorrow is a workday, and ",(0,n.jsx)(s.strong,{children:"Off"})," if it isn't."]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["You've added your first integration. You're now ready to use ",(0,n.jsx)(s.strong,{children:"Workday"})," in an automation."]}),`
`,(0,n.jsxs)(s.h2,{id:"next-steps",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#next-steps",children:"#"}),"Next steps"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Use the Workday sensor in the ",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"automation tutorial"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Add Workday again for another country. For example, add it to know when your colleagues in another country have a holiday. On the Workday integration page, select ",(0,n.jsx)(s.strong,{children:"Add service"})," and follow the same steps as in ",(0,n.jsx)(s.a,{href:"#step-1-add-the-workday-integration",children:"Step 1"}),". For more about adding an integration more than once, refer to ",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/integrations/index.html#adding-another-instance-of-an-integration",children:"Adding another instance of an integration"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Add the devices that Home Assistant discovered. Examples are smart TVs, printers, or speakers. On the ",(0,n.jsx)(s.strong,{children:"Integrations"})," page, under ",(0,n.jsx)(s.strong,{children:"Discovered"}),", select ",(0,n.jsx)(s.strong,{children:"Add"})," on the device, then follow the steps on screen."]}),`
`,(0,n.jsxs)(s.li,{children:["Find other integrations in the ",(0,n.jsx)(s.strong,{children:"Add device or integration"})," dialog. To open it from a dashboard, select ",(0,n.jsx)(s.strong,{children:"Add to Home Assistant"})," [mdi:plus] > ",(0,n.jsx)(s.strong,{children:"Add device or integration"}),". On a narrow screen, such as a phone, select the three dots [mdi:dots-vertical] menu > ",(0,n.jsx)(s.strong,{children:"Add to Home Assistant"})," > ",(0,n.jsx)(s.strong,{children:"Add device or integration"}),`. In the dialog, you can do the following:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Under ",(0,n.jsx)(s.strong,{children:"Add a device"}),", select ",(0,n.jsx)(s.strong,{children:"Discovered"})," to see the devices that Home Assistant found. If you use Zigbee, Z-Wave, or Matter, you also find buttons to add a device of that type."]}),`
`,(0,n.jsxs)(s.li,{children:["Under ",(0,n.jsx)(s.strong,{children:"Browse"}),", you find all integrations by brand. To find them by category instead, select ",(0,n.jsx)(s.strong,{children:"Browse by: Brand"})," and select ",(0,n.jsx)(s.strong,{children:"Category"}),". The dialog remembers your choice in this browser."]}),`
`,(0,n.jsxs)(s.li,{children:["To only show integrations that work without a cloud service, select ",(0,n.jsx)(s.strong,{children:"Connection: All"})," and select ",(0,n.jsx)(s.strong,{children:"Local"}),". To only show integrations that use a cloud service, select ",(0,n.jsx)(s.strong,{children:"Cloud"}),"."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["Browse the ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/index.html",children:"list of integrations"}),"."]}),`
`]}),`
`,(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/automation/",className:"link-card next-step",children:`
    `}),(0,n.jsx)(s.div,{className:"material-card text",children:(0,n.jsxs)(s.a,{href:"/home-assistant/getting-started/automation/",className:"link-card next-step",children:[`
        `,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(t,{inline:"",icon:""}),"  Automate Home Assistant"]}),`
        `,(0,n.jsx)(s.svg,{viewBox:"0 0 24 24",children:(0,n.jsx)(s.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"</div>"})})})})}),`
`]})})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fgetting-started%2Fintegration.md"]={toc:[{id:"what-you-will-build",text:"What you will build",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"step-1-add-the-workday-integration",text:"Step 1: Add the Workday integration",depth:2},{id:"step-2-find-the-workday-entities",text:"Step 2: Find the Workday entities",depth:2},{id:"step-3-rename-the-workday-entry",text:"Step 3: Rename the Workday entry",depth:2},{id:"step-4-check-the-workday-sensor",text:"Step 4: Check the Workday sensor",depth:2},{id:"next-steps",text:"Next steps",depth:2}],title:"教程：添加你的第一个集成",headingTitle:"教程：添加你的第一个集成",frontmatter:{title:"教程：添加你的第一个集成",description:"将你的第一个集成添加到 Home Assistant。从一千多个品牌中选择，大多数设置均可通过用户界面完成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将你的第一个集成添加到 Home Assistant。从一千多个品牌中选择，大多数设置均可通过用户界面完成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:o})}}]);