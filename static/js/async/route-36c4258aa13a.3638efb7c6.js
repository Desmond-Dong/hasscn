"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["np"],{Px5(e,s,t){t.N(s);var i=t.r("X1"),n=t.r("l");function l(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"模板函数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板函数",children:"#"}),"模板函数"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 通过许多自定义函数、过滤器和测试扩展了 ",(0,i.jsx)(s.a,{href:"https://jinja.palletsprojects.com/en/latest/templates/",rel:"noopener noreferrer",target:"_blank",children:"Jinja2 模板引擎"}),"。每一项都有独立页面，包含详细说明、参数与实用示例。"]}),`
`,(0,i.jsxs)(s.p,{children:["初次接触模板？请从",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"模板文档"}),"开始学习基础知识。"]}),`
`,(0,i.jsxs)(s.h2,{id:"完整清单",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完整清单",children:"#"}),"完整清单"]}),`
`,(0,i.jsxs)(s.h3,{id:"区域area",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域area",children:"#"}),"区域（",(0,i.jsx)(s.code,{children:"area"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数让您可以操作在 Home Assistant 中设置的区域。查询哪些实体或设备属于某个区域，获取区域名称和 ID，并构建可一次性对整个房间进行操作的自动化。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_id/index.html",children:"获取区域 ID：area_id"}),"：返回给定区域名称、实体 ID 或设备 ID 的区域 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_name/index.html",children:"获取区域名称：area_name"}),"：根据区域 ID、实体 ID 或设备 ID 返回区域名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_devices/index.html",children:"获取区域中的设备：area_devices"}),"：返回与给定区域关联的设备 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_entities/index.html",children:"获取区域中的实体：area_entities"}),"：返回与给定区域关联的实体 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/areas/index.html",children:"获取所有区域：areas"}),"：返回你的 Home Assistant 实例中所有区域 ID 的列表。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"集合collection",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集合collection",children:"#"}),"集合（",(0,i.jsx)(s.code,{children:"collection"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数帮助您处理数据集合：列表、集合、字典和 JSON。使用它们来合并、过滤、排序和重塑来自实体、API 响应和传入消息的数据。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/select/index.html",children:"按测试筛选条目：select"}),"：筛选列表，仅保留通过给定测试的条目。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/reject/index.html",children:"按测试移除条目：reject"}),"：过滤列表，移除通过给定测试的条目。与 select 相反。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/rejectattr/index.html",children:"按属性测试移除条目：rejectattr"}),"：过滤一个列表，移除指定属性通过测试的条目。selectattr 的反向操作。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/groupby/index.html",children:"按属性对项目分组：groupby"}),"：按共同属性对项目列表进行分组，生成 (grouper, list) 对的列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:"按属性筛选条目的测试：selectattr"}),"：筛选列表，仅保留指定属性通过测试的条目。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sum/index.html",children:"对列表中的值求和：sum"}),"：对列表中的所有值求和，支持可选的属性提取和起始值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/dictsort/index.html",children:"对字典排序：dictsort"}),"：按字典的键或值对字典排序，返回键/值对列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/reverse/index.html",children:"反转列表或字符串：reverse"}),"：反转列表中条目的顺序或字符串中字符的顺序。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/merge_response/index.html",children:"合并动作响应：merge_response"}),"：将动作响应字典合并为一个扁平列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/combine/index.html",children:"合并字典：combine"}),"：将多个字典合并为一个。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/first/index.html",children:"获取第一项：first"}),"：返回列表的第一项或字符串的第一个字符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/attr/index.html",children:"获取对象属性：attr"}),"：当属性名来自变量时，从对象中读取该属性。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/length/index.html",children:"获取集合的长度：length"}),"：返回列表中的项数、字符串中的字符数或字典中的键数。也可以使用 count。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/items/index.html",children:"获取字典键/值对：items"}),"：以元组列表的形式返回字典中的键/值对。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/last/index.html",children:"获取最后一项：last"}),"：返回列表的最后一项或字符串的最后一个字符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/union/index.html",children:"集合并集：union"}),"：返回两个列表中所有不重复的条目（集合并集）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/difference/index.html",children:"集合差集：difference"}),"：返回在第一个列表中但不在第二个列表中的项（集合差集）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/intersect/index.html",children:"集合交集：intersect"}),"：返回两个列表中共同的项（集合交集）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/batch/index.html",children:"将列表拆分为批次：batch"}),"：将列表拆分为指定大小的较小批次。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/slice/index.html",children:"将列表切分为子列表：slice"}),"：将一个列表切分为指定数量的、大小大致相等的子列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/from_json/index.html",children:"解析 JSON 字符串：from_json"}),"：将 JSON 字符串解析为 Python 对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sort/index.html",children:"排序列表：sort"}),"：对列表中的项目进行排序，支持基于属性的排序和反向排序。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/symmetric_difference/index.html",children:"求对称差集：symmetric_difference"}),"：返回仅在其中一个列表中出现的项目。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/shuffle/index.html",children:"随机打乱列表：shuffle"}),"：随机打乱列表中的项目顺序。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/to_json/index.html",children:"序列化为 JSON：to_json"}),"：将一个值序列化为 JSON 字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/unique/index.html",children:"移除重复值：unique"}),"：从列表中移除重复值，仅保留唯一项。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/flatten/index.html",children:"展平嵌套列表：flatten"}),"：将嵌套列表展平为单个扁平列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/map/index.html",children:"转换列表项：map"}),"：对列表中的每个项目应用过滤器，或从每个项目中提取属性。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/set/index.html",children:"转换为集合：set"}),"：将可迭代对象转换为集合，去除重复值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/tuple/index.html",children:"转换为元组：tuple"}),"：将可迭代对象转换为元组。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"比较comparison",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#比较comparison",children:"#"}),"比较（",(0,i.jsx)(s.code,{children:"comparison"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板测试让您可以在模板中比较值。在 if 条件和过滤器中使用它们来检查相等性、顺序或成员关系。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/ne/index.html",children:"测试不等于：ne"}),"：测试两个值是否不相等。也称为 !=。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/ge/index.html",children:"测试大于或等于：ge"}),"：测试一个值是否大于或等于另一个值。也称为 >=。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/eq/index.html",children:"测试相等：eq"}),"：测试两个值是否相等。也称为 equalto 或 ==。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/gt/index.html",children:"大于测试：gt"}),"：测试一个值是否大于另一个值。也称为 greaterthan 或 >。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/lt/index.html",children:"小于测试：lt"}),"：测试一个值是否小于另一个值。也称为 lessthan 或 <。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/le/index.html",children:"小于或等于测试：le"}),"：测试一个值是否小于或等于另一个值。也称为 <=。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"日期与时间datetime",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日期与时间datetime",children:"#"}),"日期与时间（",(0,i.jsx)(s.code,{children:"datetime"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数帮助您处理日期、时间和时长。使用它们获取当前时间、格式化时间戳以便显示、计算某件事发生在多久之前，或在不同时间表示之间进行转换。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/datetime_test/index.html",children:"测试是否为 datetime：datetime"}),"：测试一个值是否为 datetime。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/timedelta/index.html",children:"创建时间长度：timedelta"}),"：根据数值时间组件创建 timedelta 对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/utcnow/index.html",children:"当前 UTC 日期和时间：utcnow"}),"：返回当前的 UTC 日期和时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:"当前本地日期和时间：now"}),"：返回您所在本地时区的当前日期和时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/timestamp_utc/index.html",children:"将时间戳格式化为 UTC 时间：timestamp_utc"}),"：将 UNIX 时间戳格式化为 UTC 日期时间字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/timestamp_local/index.html",children:"将时间戳格式化为本地时间：timestamp_local"}),"：将 UNIX 时间戳格式化为本地日期时间字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/as_timedelta/index.html",children:"解析持续时间字符串：as_timedelta"}),"：将 ISO 8601 持续时间字符串解析为 timedelta 对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/strptime/index.html",children:"解析时间字符串：strptime"}),"：按指定格式将时间字符串解析为 datetime 对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/time_until/index.html",children:"人类可读的剩余时间：time_until"}),"：返回一个人类可读的字符串，描述距离某个日期时间还剩多少时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/time_since/index.html",children:"人类可读的时间间隔：time_since"}),"：返回一个人类可读的字符串，描述自某个日期时间以来经过了多少时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/timedelta_string/index.html",children:"人类可读的时长：timedelta_string"}),"：返回 timedelta 时长的人类可读字符串表示。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/timestamp_custom/index.html",children:"使用自定义格式格式化时间戳：timestamp_custom"}),"：使用自定义格式将 UNIX 时间戳格式化为字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/relative_time/index.html",children:"相对时间（已弃用）：relative_time"}),"：返回一个人类可读的字符串，描述某个日期时间距今多久。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/today_at/index.html",children:"在指定时间：today_at"}),"：返回今天的日期与指定时间的组合。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/as_timestamp/index.html",children:"转换为 UNIX 时间戳：as_timestamp"}),"：将日期时间对象或字符串转换为 UNIX 时间戳。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/as_local/index.html",children:"转换为本地时区：as_local"}),"：将 datetime 对象转换到您的本地时区。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/as_datetime/index.html",children:"转换为日期时间：as_datetime"}),"：将字符串或时间戳转换为日期时间对象。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"设备device",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备device",children:"#"}),"设备（",(0,i.jsx)(s.code,{children:"device"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数让您可以操作 Home Assistant 中的设备。查询设备名称、ID、属性，并查找哪些实体属于某个设备。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/is_device_attr/index.html",children:"测试设备属性：is_device_attr"}),"：测试设备的特定属性是否具有给定的值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_id/index.html",children:"获取设备 ID：device_id"}),"：返回给定实体 ID 或设备名称对应的设备 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_entities/index.html",children:"获取设备的实体：device_entities"}),"：返回与给定设备关联的实体 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_name/index.html",children:"获取设备名称：device_name"}),"：根据设备 ID 或实体 ID 返回设备名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_attr/index.html",children:"获取设备属性：device_attr"}),"：返回设备中特定属性的值。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"编码encoding",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#编码encoding",children:"#"}),"编码（",(0,i.jsx)(s.code,{children:"encoding"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数用于编码、解码和哈希数据。使用它们将字节转换为可读文本、生成校验和，或为需要特定编码的 API 准备数据。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/base64_encode/index.html",children:"编码为 base64：base64_encode"}),"：将字符串或字节编码为 base64 字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/base64_decode/index.html",children:"从 base64 解码：base64_decode"}),"：解码 base64 编码的字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/from_hex/index.html",children:"将十六进制字符串解码为字节：from_hex"}),"：将十六进制字符串解码为字节。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/pack/index.html",children:"将值打包为字节：pack"}),"：使用 Python struct 格式字符串将值打包为字节。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/unpack/index.html",children:"将字节解包为值：unpack"}),"：使用 Python struct 格式字符串将字节解包为一个值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/md5/index.html",children:"MD5 哈希：md5"}),"：计算字符串的 MD5 哈希值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sha1/index.html",children:"SHA1 哈希：sha1"}),"：计算字符串的 SHA1 哈希值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sha256/index.html",children:"SHA256 哈希：sha256"}),"：计算字符串的 SHA256 哈希值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sha512/index.html",children:"SHA512 哈希：sha512"}),"：计算字符串的 SHA512 哈希值。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"实体entity",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体entity",children:"#"}),"实体（",(0,i.jsx)(s.code,{children:"entity"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数让您可以操作 Home Assistant 中的实体。获取实体名称、检查可见性，并查询实体所属的集成或配置条目。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/is_hidden_entity/index.html",children:"测试实体是否隐藏：is_hidden_entity"}),"：测试一个实体（entity）是否在实体注册表中处于隐藏状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/integration_entities/index.html",children:"获取某个集成的实体：integration_entities"}),"：返回与某个集成或配置条目关联的实体 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/config_entry_id/index.html",children:"获取配置条目 ID：config_entry_id"}),"：从实体 ID 获取配置条目 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/config_entry_attr/index.html",children:"获取配置条目属性：config_entry_attr"}),"：从配置条目中获取特定属性。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/entity_name/index.html",children:"获取实体名称：entity_name"}),"：根据实体 ID 获取实体名称，不包含其设备的名称。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"楼层floor",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#楼层floor",children:"#"}),"楼层（",(0,i.jsx)(s.code,{children:"floor"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数让您可以操作 Home Assistant 中的楼层。查询楼层名称和 ID，查找哪些区域属于某个楼层，并获取整个楼层的所有实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/floor_id/index.html",children:"获取楼层 ID：floor_id"}),"：根据给定的楼层名称、区域名称、设备 ID 或实体 ID 返回对应的楼层 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/floor_name/index.html",children:"获取楼层名称：floor_name"}),"：根据楼层 ID、区域名称、设备 ID 或实体 ID 返回楼层的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/floor_areas/index.html",children:"获取楼层上的区域：floor_areas"}),"：返回属于给定楼层的区域 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/floor_entities/index.html",children:"获取楼层上的实体：floor_entities"}),"：返回指定楼层上所有实体的实体 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/floors/index.html",children:"获取所有楼层：floors"}),"：返回 Home Assistant 实例中所有楼层 ID 的列表。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"函数式functional",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数式functional",children:"#"}),"函数式（",(0,i.jsx)(s.code,{children:"functional"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数帮助您处理控制流、条件逻辑和通用工具操作。它们让您能够做出决策、转换值，并以灵活的方式处理数据。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/namespace/index.html",children:"创建可变命名空间：namespace"}),"：创建一个可变的命名空间对象，用于在模板中的循环作用域之间存储变量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/dict/index.html",children:"创建字典：dict"}),"：从关键字参数创建字典。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/apply/index.html",children:"动态调用函数：apply"}),"：以某个值作为参数调用函数，让你可以把任意函数传入需要过滤器（filter）的地方。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/contains/index.html",children:"检查值是否包含另一个值：contains"}),"：测试一个值是否包含另一个值。适用于字符串、列表和字典。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/as_function/index.html",children:"将宏转换为函数：as_function"}),"：将模板宏转换为可复用的函数，你可以将其传递给 map、select 和 reject。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/version/index.html",children:"解析版本字符串：version"}),"：将字符串转换为支持比较运算符的版本对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/iif/index.html",children:"立即 if（三元表达式）：iif"}),"：在单个表达式中实现基本 if/else 逻辑的简写方式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/joiner/index.html",children:"连接循环迭代：joiner"}),"：创建一个辅助元素，用分隔符连接循环迭代，首次调用时返回空字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/range/index.html",children:"生成数字序列：range"}),"：生成一个数字序列，类似于 Python 的 range()。常用于循环特定次数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/lipsum/index.html",children:"生成占位文本：lipsum"}),"：生成 lorem ipsum 占位文本。可用于测试和原型设计模板。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/random/index.html",children:"选择随机值：random"}),"：从列表中随机选择一个值。每次模板求值时都会返回不同的值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/cycler/index.html",children:"循环取值：cycler"}),"：创建一个可在值列表之间循环的对象。适用于在循环中交替使用不同的值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/zip/index.html",children:"组合可迭代对象：zip"}),"：将多个可迭代对象按位置配对，压缩成一个元组列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/ord/index.html",children:"Unicode 码点：ord"}),"：返回单个字符的 Unicode 码点。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"标签label",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#标签label",children:"#"}),"标签（",(0,i.jsx)(s.code,{children:"label"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数让您可以操作 Home Assistant 中的标签。标签是您可以分配给实体、设备和区域以进行组织的标记。使用这些函数查询标签、查找具有特定标签的项目，并构建对已标记项目组进行操作的自动化。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/label_id/index.html",children:"获取标签 ID：label_id"}),"：返回给定标签名称对应的标签 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/label_description/index.html",children:"获取标签描述：label_description"}),"：根据标签 ID 返回标签的描述。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/label_name/index.html",children:"获取标签名称：label_name"}),"：根据标签 ID 返回标签的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/label_areas/index.html",children:"获取带有标签的区域：label_areas"}),"：返回已分配特定标签的区域 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/label_devices/index.html",children:"获取带有标签的设备：label_devices"}),"：返回已分配特定标签的设备 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/label_entities/index.html",children:"获取带有标签的实体：label_entities"}),"：返回被分配了特定标签的实体 ID 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/labels/index.html",children:"获取所有标签：labels"}),"：返回所有标签 ID 的列表，或分配给特定实体、设备或区域的标签。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数学math",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数学math",children:"#"}),"数学（",(0,i.jsx)(s.code,{children:"math"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数为您的模板提供数学运算。从基本的算术辅助函数到三角函数、统计和数值约束，它们让您能够对传感器数据、跨房间的平均值等进行计算。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/bitwise_or/index.html",children:"按位 OR：bitwise_or"}),"：对两个值执行按位 OR 运算。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/bitwise_xor/index.html",children:"按位异或：bitwise_xor"}),"：对两个值执行按位异或（XOR，exclusive OR）运算。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/bitwise_and/index.html",children:"按位与：bitwise_and"}),"：对两个值执行按位与运算。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/divisibleby/index.html",children:"测试是否能被整除：divisibleby"}),"：测试一个数字是否能被另一个数字整除。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/even/index.html",children:"测试是否为偶数：even"}),"：测试一个数字是否为偶数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/log/index.html",children:"对数：log"}),"：返回一个值的对数，可指定底数（默认为自然对数）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/acos/index.html",children:"反余弦：acos"}),"：返回一个值的反余弦（arc cosine），单位为弧度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/atan/index.html",children:"反正切（逆正切）：atan"}),"：返回一个值的反正切（逆正切），单位为弧度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/asin/index.html",children:"反正弦（逆正弦）：asin"}),"：返回某个值的反正弦（逆正弦），单位为弧度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/clamp/index.html",children:"将数值限制（钳制）在范围内：clamp"}),"：将数值限制在最小值和最大值之间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/abs/index.html",children:"绝对值：abs"}),"：返回一个数字的绝对值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/e/index.html",children:"欧拉数：e"}),"：数学常数 e（欧拉数），约等于 2.71828。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sqrt/index.html",children:"平方根：sqrt"}),"：返回一个值的平方根。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/average/index.html",children:"平均值（算术平均）：average"}),"：计算一组数值的算术平均值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/odd/index.html",children:"奇数测试：odd"}),"：测试一个数字是否为奇数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/atan2/index.html",children:"四象限反正切：atan2"}),"：返回 y/x 的四象限反正切值，单位为弧度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/median/index.html",children:"统计中位数：median"}),"：计算一组数值的统计中位数（中间值）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/statistical_mode/index.html",children:"统计众数：statistical_mode"}),"：返回一组值中出现频率最高的值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/wrap/index.html",children:"循环折返数值：wrap"}),"：在给定范围内对数值进行循环折返。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/cos/index.html",children:"余弦：cos"}),"：返回以弧度表示的值的余弦。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/remap/index.html",children:"在范围之间重新映射数值：remap"}),"：将一个数值从一个数字范围重新映射到另一个范围，支持可选的步进和边界处理。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/tan/index.html",children:"正切：tan"}),"：返回以弧度给出的值的正切。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sin/index.html",children:"正弦：sin"}),"：返回以弧度表示的值的正弦。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/max/index.html",children:"最大值：max"}),"：返回一组值中的最大值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/min/index.html",children:"最小值：min"}),"：返回一组值中的最小值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/pi/index.html",children:"Pi: pi"}),"：数学常数 pi，约等于 3.14159。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/tau/index.html",children:"Tau: tau"}),"：数学常数 tau（2 * pi），约为 6.28318。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"正则表达式regex",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#正则表达式regex",children:"#"}),"正则表达式（",(0,i.jsx)(s.code,{children:"regex"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数让您可以使用正则表达式搜索、匹配和转换文本。当您需要提取字符串的特定部分、验证格式或替换传感器值中的模式时，可以使用它们。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/search/index.html",children:"测试字符串是否包含模式：search"}),"：检查字符串中任意位置是否包含正则表达式模式的模板测试。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/match/index.html",children:"测试字符串是否匹配模式：match"}),"：模板测试，检查字符串是否在开头匹配正则表达式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/regex_findall/index.html",children:"查找所有正则表达式匹配：regex_findall"}),"：查找字符串中正则表达式模式的所有匹配项，并以列表形式返回。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/regex_findall_index/index.html",children:"查找指定索引处的正则表达式匹配：regex_findall_index"}),"：查找正则表达式模式的所有匹配项，并返回指定索引处的匹配。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/regex_match/index.html",children:"匹配正则表达式模式：regex_match"}),"：测试字符串是否在开头匹配正则表达式模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/regex_replace/index.html",children:"使用正则表达式模式替换：regex_replace"}),"：替换字符串中所有匹配正则表达式模式的内容。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/regex_search/index.html",children:"搜索正则表达式模式：regex_search"}),"：在字符串中的任意位置搜索正则表达式模式。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"修复repairs",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修复repairs",children:"#"}),"修复（",(0,i.jsx)(s.code,{children:"repairs"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数让您可以读取 Home Assistant 标记的修复问题。使用它们构建仪表盘或通知，以呈现需要您关注的问题。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/issues/index.html",children:"获取所有修复问题：issues"}),"：返回 Home Assistant 中所有当前的修复问题，包括已忽略的问题。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/issue/index.html",children:"获取特定的修复问题：issue"}),"：按集成域和问题 ID 返回特定修复问题；如果不存在，则返回 None。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"状态state",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态state",children:"#"}),"状态（",(0,i.jsx)(s.code,{children:"state"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数让您可以访问和检查实体的状态。它们是 Home Assistant 中大多数模板逻辑的基础，让您能够读取传感器值、检查设备的开或关状态，并对智能家居中的变化做出反应。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/is_state/index.html",children:"测试实体状态：is_state"}),"：测试实体（entity）是否处于特定状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/is_state_attr/index.html",children:"测试状态属性：is_state_attr"}),"：测试实体（entity）的特定属性是否具有给定值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/closest/index.html",children:"查找最近的实体：closest"}),"：查找距离给定位置、家庭或其他实体最近的实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/state_attr_translated/index.html",children:"获取翻译后的属性值：state_attr_translated"}),"：返回实体（entity）状态中特定属性的翻译后的值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/state_translated/index.html",children:"获取翻译后的状态：state_translated"}),"：以您配置的语言返回实体的翻译后状态值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/states/index.html",children:"获取实体状态：states"}),"：返回实体的状态值，或让你遍历所有实体状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/state_attr/index.html",children:"获取状态属性：state_attr"}),"：从实体的状态中返回特定属性的值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/distance/index.html",children:"计算距离：distance"}),"：计算两点之间或从家出发的距离，单位为公里或英里。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/has_value/index.html",children:"检查实体是否有值：has_value"}),"：测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/expand/index.html",children:"将组展开为实体：expand"}),"：将组和地理位置区域展开为单个实体状态对象的列表。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"字符串strings",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#字符串strings",children:"#"}),"字符串（",(0,i.jsx)(s.code,{children:"strings"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数帮助您格式化、转换和塑造文本。使用它们构建友好的消息、清理传感器值，或为仪表盘和通知准备文本。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/wordwrap/index.html",children:"按行宽换行文本：wordwrap"}),"：通过插入换行符，将文本按给定的行宽进行换行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/safe/index.html",children:"标记为安全 HTML：safe"}),"：将字符串标记为安全 HTML，使后续的 escape 过滤器对其不做更改。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/urlencode/index.html",children:"对值进行 URL 编码：urlencode"}),"：对由值组成的字典进行 URL 编码，以便在 HTTP 请求中使用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/urlize/index.html",children:"将 URL 转换为 HTML 链接：urlize"}),"：将纯文本 URL 转换为 HTML 链接。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/join/index.html",children:"将列表连接为字符串：join"}),"：将值列表连接为单个字符串，每个元素之间使用分隔符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/ordinal/index.html",children:"将数字转换为序数词：ordinal"}),"：将数字转换为其序数词字符串表示形式（1st、2nd、3rd 等等）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/truncate/index.html",children:"将文本截断到指定长度：truncate"}),"：将字符串截断到给定长度，如果字符串被缩短则追加省略号。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/xmlattr/index.html",children:"将字典转换为 HTML 属性：xmlattr"}),"：将字典转换为 XML/HTML 属性字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/filesizeformat/index.html",children:"将字节大小格式化为人类可读格式：filesizeformat"}),"：将字节数格式化为人类可读的文件大小字符串，例如 1.2 MB。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/pprint/index.html",children:"美化输出值：pprint"}),"：以易读的格式美化输出值，便于调试模板。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/forceescape/index.html",children:"强制转义 HTML 字符：forceescape"}),"：转义 HTML 特殊字符，即使字符串已被标记为安全。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/striptags/index.html",children:"去除 HTML 标签：striptags"}),"：从字符串中移除所有 HTML/XML 标签，仅保留文本内容。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/trim/index.html",children:"去除空白字符：trim"}),"：去除字符串开头和结尾的空白字符（或指定字符）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/capitalize/index.html",children:"首字母大写：capitalize"}),"：将字符串的首字符转换为大写，并将其余字符转换为小写。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/indent/index.html",children:"缩进文本：indent"}),"：按给定的空格数缩进文本，并可为第一行和空行提供选项。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/replace/index.html",children:"替换字符串中的内容：replace"}),"：将子字符串的所有出现替换为另一个字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/wordcount/index.html",children:"统计文本中的单词数：wordcount"}),"：统计字符串中的单词数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/center/index.html",children:"在字段中居中文本：center"}),"：将字符串在给定宽度的字段中居中，并用空格填充。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/slugify/index.html",children:"转换为 slug 格式：slugify"}),"：将字符串转换为 slug 格式，可指定分隔符字符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/title/index.html",children:"转换为标题格式：title"}),"：将字符串转换为标题格式，将每个单词的首字母大写。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/upper/index.html",children:"转换为大写：upper"}),"：将字符串中的所有字符转换为大写。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/lower/index.html",children:"转换为小写：lower"}),"：将字符串中的所有字符转换为小写。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/escape/index.html",children:"转义 HTML 字符：escape"}),"：转义字符串中的 HTML 特殊字符，使其以字面文本形式显示。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/format/index.html",children:"Printf 风格的字符串格式化：format"}),"：使用 %s、%d、%f 等 printf 风格的占位符格式化字符串。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"类型转换type",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#类型转换type",children:"#"}),"类型转换（",(0,i.jsx)(s.code,{children:"type"}),"）"]}),`
`,(0,i.jsx)(s.p,{children:"这些模板函数在文本、数字和其他类型之间转换值，并让您可以检查值当前的类型。每当您需要将传感器状态转换为数字进行数学运算，或在处理数据之前验证其结构时，都可以使用它们。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/string_like/index.html",children:"测试类字符串：string_like"}),"：测试一个值是否为字符串、bytes 或 bytearray。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/callable/index.html",children:"测试是否可调用：callable"}),"：测试一个值是否可调用（即函数或方法）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/iterable/index.html",children:"测试是否可迭代：iterable"}),"：测试一个值是否可迭代。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/false_test/index.html",children:"测试是否为 false：false"}),"：测试某个值是否为 false。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/float_test/index.html",children:"测试是否为 float：float"}),"：测试某个值是否为浮点数类型。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/boolean_test/index.html",children:"测试是否为布尔值：boolean"}),"：测试某个值是否为布尔类型。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/set_test/index.html",children:"测试是否为集合：set"}),"：测试一个值是否为集合（set）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/true_test/index.html",children:"测试是否为真：true"}),"：测试一个值是否为 true。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/integer_test/index.html",children:"测试是否为整数：integer"}),"：测试某个值是否为整数类型。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/string_test/index.html",children:"测试是否为字符串：string"}),"：测试一个值是否为字符串类型。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/undefined/index.html",children:"测试是否未定义：undefined"}),"：测试变量是否未定义。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/defined/index.html",children:"测试是否已定义：defined"}),"：测试某个变量是否已定义（而非未定义）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/in_test/index.html",children:"测试是否在序列中：in"}),"：测试某个值是否包含在序列中。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sameas/index.html",children:"测试同一对象：sameas"}),"：测试一个值是否与另一个值是同一对象（同一性检查）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/is_number/index.html",children:"测试值是否为数字：is_number"}),"：测试某个值是否可以转换为有限数字。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/round/index.html",children:"对数字进行四舍五入：round"}),"：使用多种舍入方法将数值四舍五入到指定的小数位数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/typeof/index.html",children:"获取值的类型：typeof"}),"：以字符串形式返回值的类型名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/default/index.html",children:"设置默认值：default"}),"：如果变量未定义，则提供回退值。可选地还会替换 none、空值和 false 值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/multiply/index.html",children:"数值相乘：multiply"}),"：将数值乘以指定的量，转换失败时可返回可选的默认值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/add/index.html",children:"为数值添加：add"}),"：将指定的数值加到一个数值上，如果转换失败可返回可选的默认值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/tojson/index.html",children:"序列化为 JSON：tojson"}),"：将值序列化为 JSON 格式的字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/is_defined/index.html",children:"要求值已定义：is_defined"}),"：如果值未定义则强制产生模板错误，确保变量在使用前已存在。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/bool/index.html",children:"转换为布尔值：bool"}),"：将值转换为布尔值（true/false），并可在转换失败时提供可选的默认值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/float/index.html",children:"转换为浮点数：float"}),"：将值转换为浮点数，转换失败时可返回可选的默认值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/list/index.html",children:"转换为列表：list"}),"：将值转换为列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/int/index.html",children:"转换为整数：int"}),"：将值转换为整数，转换失败时可返回可选的默认值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/string/index.html",children:"转换为字符串：string"}),"：将一个值转换为其字符串表示形式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sequence/index.html",children:"sequence 测试"}),"：测试一个值是否为序列（sequence，列表、元组、字符串或字典）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/list_test/index.html",children:"Test if list: list"}),"：测试一个值是否为列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/mapping/index.html",children:"Test if mapping: mapping"}),"：测试一个值是否为映射（mapping，字典）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/none/index.html",children:"Test if none: none"}),"：测试一个值是否为 None。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/number_test/index.html",children:"Test if number: number"}),"：测试一个值是否为数字（整数或浮点数）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/timedelta_test/index.html",children:"Test if timedelta: timedelta"}),"：测试某个值是否为 timedelta。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/tuple_test/index.html",children:"Test if tuple: tuple"}),"：测试一个值是否为元组（tuple）。"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Findex.md"]={toc:[{id:"完整清单",text:"完整清单",depth:2},{id:"区域area",text:"区域（`area`）",depth:3},{id:"集合collection",text:"集合（`collection`）",depth:3},{id:"比较comparison",text:"比较（`comparison`）",depth:3},{id:"日期与时间datetime",text:"日期与时间（`datetime`）",depth:3},{id:"设备device",text:"设备（`device`）",depth:3},{id:"编码encoding",text:"编码（`encoding`）",depth:3},{id:"实体entity",text:"实体（`entity`）",depth:3},{id:"楼层floor",text:"楼层（`floor`）",depth:3},{id:"函数式functional",text:"函数式（`functional`）",depth:3},{id:"标签label",text:"标签（`label`）",depth:3},{id:"数学math",text:"数学（`math`）",depth:3},{id:"正则表达式regex",text:"正则表达式（`regex`）",depth:3},{id:"修复repairs",text:"修复（`repairs`）",depth:3},{id:"状态state",text:"状态（`state`）",depth:3},{id:"字符串strings",text:"字符串（`strings`）",depth:3},{id:"类型转换type",text:"类型转换（`type`）",depth:3}],title:"模板函数",headingTitle:"模板函数",frontmatter:{title:"模板函数",description:"Home Assistant 中所有可用模板函数、过滤器和测试的参考。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Home Assistant 中所有可用模板函数、过滤器和测试的参考。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:a})}}]);