> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 模板函数

Home Assistant 通过许多自定义函数、过滤器和测试扩展了 [Jinja2 模板引擎](https://jinja.palletsprojects.com/en/latest/templates/)。每一项都有独立页面，包含详细说明、参数与实用示例。

初次接触模板？请从[模板文档](/home-assistant/docs/templating/index.md)开始学习基础知识。

## 完整清单

### 区域（`area`）

这些模板函数让您可以操作在 Home Assistant 中设置的区域。查询哪些实体或设备属于某个区域，获取区域名称和 ID，并构建可一次性对整个房间进行操作的自动化。

- [获取区域 ID：area_id](/home-assistant/template-functions/area_id/index.md)：返回给定区域名称、实体 ID 或设备 ID 的区域 ID。
- [获取区域名称：area_name](/home-assistant/template-functions/area_name/index.md)：根据区域 ID、实体 ID 或设备 ID 返回区域名称。
- [获取区域中的设备：area_devices](/home-assistant/template-functions/area_devices/index.md)：返回与给定区域关联的设备 ID 列表。
- [获取区域中的实体：area_entities](/home-assistant/template-functions/area_entities/index.md)：返回与给定区域关联的实体 ID 列表。
- [获取所有区域：areas](/home-assistant/template-functions/areas/index.md)：返回你的 Home Assistant 实例中所有区域 ID 的列表。

### 集合（`collection`）

这些模板函数帮助您处理数据集合：列表、集合、字典和 JSON。使用它们来合并、过滤、排序和重塑来自实体、API 响应和传入消息的数据。

- [按测试筛选条目：select](/home-assistant/template-functions/select/index.md)：筛选列表，仅保留通过给定测试的条目。
- [按测试移除条目：reject](/home-assistant/template-functions/reject/index.md)：过滤列表，移除通过给定测试的条目。与 select 相反。
- [按属性测试移除条目：rejectattr](/home-assistant/template-functions/rejectattr/index.md)：过滤一个列表，移除指定属性通过测试的条目。selectattr 的反向操作。
- [按属性对项目分组：groupby](/home-assistant/template-functions/groupby/index.md)：按共同属性对项目列表进行分组，生成 (grouper, list) 对的列表。
- [按属性筛选条目的测试：selectattr](/home-assistant/template-functions/selectattr/index.md)：筛选列表，仅保留指定属性通过测试的条目。
- [对列表中的值求和：sum](/home-assistant/template-functions/sum/index.md)：对列表中的所有值求和，支持可选的属性提取和起始值。
- [对字典排序：dictsort](/home-assistant/template-functions/dictsort/index.md)：按字典的键或值对字典排序，返回键/值对列表。
- [反转列表或字符串：reverse](/home-assistant/template-functions/reverse/index.md)：反转列表中条目的顺序或字符串中字符的顺序。
- [合并动作响应：merge_response](/home-assistant/template-functions/merge_response/index.md)：将动作响应字典合并为一个扁平列表。
- [合并字典：combine](/home-assistant/template-functions/combine/index.md)：将多个字典合并为一个。
- [获取第一项：first](/home-assistant/template-functions/first/index.md)：返回列表的第一项或字符串的第一个字符。
- [获取对象属性：attr](/home-assistant/template-functions/attr/index.md)：当属性名来自变量时，从对象中读取该属性。
- [获取集合的长度：length](/home-assistant/template-functions/length/index.md)：返回列表中的项数、字符串中的字符数或字典中的键数。也可以使用 count。
- [获取字典键/值对：items](/home-assistant/template-functions/items/index.md)：以元组列表的形式返回字典中的键/值对。
- [获取最后一项：last](/home-assistant/template-functions/last/index.md)：返回列表的最后一项或字符串的最后一个字符。
- [集合并集：union](/home-assistant/template-functions/union/index.md)：返回两个列表中所有不重复的条目（集合并集）。
- [集合差集：difference](/home-assistant/template-functions/difference/index.md)：返回在第一个列表中但不在第二个列表中的项（集合差集）。
- [集合交集：intersect](/home-assistant/template-functions/intersect/index.md)：返回两个列表中共同的项（集合交集）。
- [将列表拆分为批次：batch](/home-assistant/template-functions/batch/index.md)：将列表拆分为指定大小的较小批次。
- [将列表切分为子列表：slice](/home-assistant/template-functions/slice/index.md)：将一个列表切分为指定数量的、大小大致相等的子列表。
- [解析 JSON 字符串：from_json](/home-assistant/template-functions/from_json/index.md)：将 JSON 字符串解析为 Python 对象。
- [排序列表：sort](/home-assistant/template-functions/sort/index.md)：对列表中的项目进行排序，支持基于属性的排序和反向排序。
- [求对称差集：symmetric_difference](/home-assistant/template-functions/symmetric_difference/index.md)：返回仅在其中一个列表中出现的项目。
- [随机打乱列表：shuffle](/home-assistant/template-functions/shuffle/index.md)：随机打乱列表中的项目顺序。
- [序列化为 JSON：to_json](/home-assistant/template-functions/to_json/index.md)：将一个值序列化为 JSON 字符串。
- [移除重复值：unique](/home-assistant/template-functions/unique/index.md)：从列表中移除重复值，仅保留唯一项。
- [展平嵌套列表：flatten](/home-assistant/template-functions/flatten/index.md)：将嵌套列表展平为单个扁平列表。
- [转换列表项：map](/home-assistant/template-functions/map/index.md)：对列表中的每个项目应用过滤器，或从每个项目中提取属性。
- [转换为集合：set](/home-assistant/template-functions/set/index.md)：将可迭代对象转换为集合，去除重复值。
- [转换为元组：tuple](/home-assistant/template-functions/tuple/index.md)：将可迭代对象转换为元组。

### 比较（`comparison`）

这些模板测试让您可以在模板中比较值。在 if 条件和过滤器中使用它们来检查相等性、顺序或成员关系。

- [测试不等于：ne](/home-assistant/template-functions/ne/index.md)：测试两个值是否不相等。也称为 !=。
- [测试大于或等于：ge](/home-assistant/template-functions/ge/index.md)：测试一个值是否大于或等于另一个值。也称为 >=。
- [测试相等：eq](/home-assistant/template-functions/eq/index.md)：测试两个值是否相等。也称为 equalto 或 ==。
- [大于测试：gt](/home-assistant/template-functions/gt/index.md)：测试一个值是否大于另一个值。也称为 greaterthan 或 >。
- [小于测试：lt](/home-assistant/template-functions/lt/index.md)：测试一个值是否小于另一个值。也称为 lessthan 或 \<。
- [小于或等于测试：le](/home-assistant/template-functions/le/index.md)：测试一个值是否小于或等于另一个值。也称为 \<=。

### 日期与时间（`datetime`）

这些模板函数帮助您处理日期、时间和时长。使用它们获取当前时间、格式化时间戳以便显示、计算某件事发生在多久之前，或在不同时间表示之间进行转换。

- [测试是否为 datetime：datetime](/home-assistant/template-functions/datetime_test/index.md)：测试一个值是否为 datetime。
- [创建时间长度：timedelta](/home-assistant/template-functions/timedelta/index.md)：根据数值时间组件创建 timedelta 对象。
- [当前 UTC 日期和时间：utcnow](/home-assistant/template-functions/utcnow/index.md)：返回当前的 UTC 日期和时间。
- [当前本地日期和时间：now](/home-assistant/template-functions/now/index.md)：返回您所在本地时区的当前日期和时间。
- [将时间戳格式化为 UTC 时间：timestamp_utc](/home-assistant/template-functions/timestamp_utc/index.md)：将 UNIX 时间戳格式化为 UTC 日期时间字符串。
- [将时间戳格式化为本地时间：timestamp_local](/home-assistant/template-functions/timestamp_local/index.md)：将 UNIX 时间戳格式化为本地日期时间字符串。
- [解析持续时间字符串：as_timedelta](/home-assistant/template-functions/as_timedelta/index.md)：将 ISO 8601 持续时间字符串解析为 timedelta 对象。
- [解析时间字符串：strptime](/home-assistant/template-functions/strptime/index.md)：按指定格式将时间字符串解析为 datetime 对象。
- [人类可读的剩余时间：time_until](/home-assistant/template-functions/time_until/index.md)：返回一个人类可读的字符串，描述距离某个日期时间还剩多少时间。
- [人类可读的时间间隔：time_since](/home-assistant/template-functions/time_since/index.md)：返回一个人类可读的字符串，描述自某个日期时间以来经过了多少时间。
- [人类可读的时长：timedelta_string](/home-assistant/template-functions/timedelta_string/index.md)：返回 timedelta 时长的人类可读字符串表示。
- [使用自定义格式格式化时间戳：timestamp_custom](/home-assistant/template-functions/timestamp_custom/index.md)：使用自定义格式将 UNIX 时间戳格式化为字符串。
- [相对时间（已弃用）：relative_time](/home-assistant/template-functions/relative_time/index.md)：返回一个人类可读的字符串，描述某个日期时间距今多久。
- [在指定时间：today_at](/home-assistant/template-functions/today_at/index.md)：返回今天的日期与指定时间的组合。
- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/index.md)：将日期时间对象或字符串转换为 UNIX 时间戳。
- [转换为本地时区：as_local](/home-assistant/template-functions/as_local/index.md)：将 datetime 对象转换到您的本地时区。
- [转换为日期时间：as_datetime](/home-assistant/template-functions/as_datetime/index.md)：将字符串或时间戳转换为日期时间对象。

### 设备（`device`）

这些模板函数让您可以操作 Home Assistant 中的设备。查询设备名称、ID、属性，并查找哪些实体属于某个设备。

- [测试设备属性：is_device_attr](/home-assistant/template-functions/is_device_attr/index.md)：测试设备的特定属性是否具有给定的值。
- [获取设备 ID：device_id](/home-assistant/template-functions/device_id/index.md)：返回给定实体 ID 或设备名称对应的设备 ID。
- [获取设备的实体：device_entities](/home-assistant/template-functions/device_entities/index.md)：返回与给定设备关联的实体 ID 列表。
- [获取设备名称：device_name](/home-assistant/template-functions/device_name/index.md)：根据设备 ID 或实体 ID 返回设备名称。
- [获取设备属性：device_attr](/home-assistant/template-functions/device_attr/index.md)：返回设备中特定属性的值。

### 编码（`encoding`）

这些模板函数用于编码、解码和哈希数据。使用它们将字节转换为可读文本、生成校验和，或为需要特定编码的 API 准备数据。

- [编码为 base64：base64_encode](/home-assistant/template-functions/base64_encode/index.md)：将字符串或字节编码为 base64 字符串。
- [从 base64 解码：base64_decode](/home-assistant/template-functions/base64_decode/index.md)：解码 base64 编码的字符串。
- [将十六进制字符串解码为字节：from_hex](/home-assistant/template-functions/from_hex/index.md)：将十六进制字符串解码为字节。
- [将值打包为字节：pack](/home-assistant/template-functions/pack/index.md)：使用 Python struct 格式字符串将值打包为字节。
- [将字节解包为值：unpack](/home-assistant/template-functions/unpack/index.md)：使用 Python struct 格式字符串将字节解包为一个值。
- [MD5 哈希：md5](/home-assistant/template-functions/md5/index.md)：计算字符串的 MD5 哈希值。
- [SHA1 哈希：sha1](/home-assistant/template-functions/sha1/index.md)：计算字符串的 SHA1 哈希值。
- [SHA256 哈希：sha256](/home-assistant/template-functions/sha256/index.md)：计算字符串的 SHA256 哈希值。
- [SHA512 哈希：sha512](/home-assistant/template-functions/sha512/index.md)：计算字符串的 SHA512 哈希值。

### 实体（`entity`）

这些模板函数让您可以操作 Home Assistant 中的实体。获取实体名称、检查可见性，并查询实体所属的集成或配置条目。

- [测试实体是否隐藏：is_hidden_entity](/home-assistant/template-functions/is_hidden_entity/index.md)：测试一个实体（entity）是否在实体注册表中处于隐藏状态。
- [获取某个集成的实体：integration_entities](/home-assistant/template-functions/integration_entities/index.md)：返回与某个集成或配置条目关联的实体 ID 列表。
- [获取配置条目 ID：config_entry_id](/home-assistant/template-functions/config_entry_id/index.md)：从实体 ID 获取配置条目 ID。
- [获取配置条目属性：config_entry_attr](/home-assistant/template-functions/config_entry_attr/index.md)：从配置条目中获取特定属性。
- [获取实体名称：entity_name](/home-assistant/template-functions/entity_name/index.md)：根据实体 ID 获取实体名称，不包含其设备的名称。

### 楼层（`floor`）

这些模板函数让您可以操作 Home Assistant 中的楼层。查询楼层名称和 ID，查找哪些区域属于某个楼层，并获取整个楼层的所有实体。

- [获取楼层 ID：floor_id](/home-assistant/template-functions/floor_id/index.md)：根据给定的楼层名称、区域名称、设备 ID 或实体 ID 返回对应的楼层 ID。
- [获取楼层名称：floor_name](/home-assistant/template-functions/floor_name/index.md)：根据楼层 ID、区域名称、设备 ID 或实体 ID 返回楼层的名称。
- [获取楼层上的区域：floor_areas](/home-assistant/template-functions/floor_areas/index.md)：返回属于给定楼层的区域 ID 列表。
- [获取楼层上的实体：floor_entities](/home-assistant/template-functions/floor_entities/index.md)：返回指定楼层上所有实体的实体 ID 列表。
- [获取所有楼层：floors](/home-assistant/template-functions/floors/index.md)：返回 Home Assistant 实例中所有楼层 ID 的列表。

### 函数式（`functional`）

这些模板函数帮助您处理控制流、条件逻辑和通用工具操作。它们让您能够做出决策、转换值，并以灵活的方式处理数据。

- [创建可变命名空间：namespace](/home-assistant/template-functions/namespace/index.md)：创建一个可变的命名空间对象，用于在模板中的循环作用域之间存储变量。
- [创建字典：dict](/home-assistant/template-functions/dict/index.md)：从关键字参数创建字典。
- [动态调用函数：apply](/home-assistant/template-functions/apply/index.md)：以某个值作为参数调用函数，让你可以把任意函数传入需要过滤器（filter）的地方。
- [检查值是否包含另一个值：contains](/home-assistant/template-functions/contains/index.md)：测试一个值是否包含另一个值。适用于字符串、列表和字典。
- [将宏转换为函数：as_function](/home-assistant/template-functions/as_function/index.md)：将模板宏转换为可复用的函数，你可以将其传递给 map、select 和 reject。
- [解析版本字符串：version](/home-assistant/template-functions/version/index.md)：将字符串转换为支持比较运算符的版本对象。
- [立即 if（三元表达式）：iif](/home-assistant/template-functions/iif/index.md)：在单个表达式中实现基本 if/else 逻辑的简写方式。
- [连接循环迭代：joiner](/home-assistant/template-functions/joiner/index.md)：创建一个辅助元素，用分隔符连接循环迭代，首次调用时返回空字符串。
- [生成数字序列：range](/home-assistant/template-functions/range/index.md)：生成一个数字序列，类似于 Python 的 range()。常用于循环特定次数。
- [生成占位文本：lipsum](/home-assistant/template-functions/lipsum/index.md)：生成 lorem ipsum 占位文本。可用于测试和原型设计模板。
- [选择随机值：random](/home-assistant/template-functions/random/index.md)：从列表中随机选择一个值。每次模板求值时都会返回不同的值。
- [循环取值：cycler](/home-assistant/template-functions/cycler/index.md)：创建一个可在值列表之间循环的对象。适用于在循环中交替使用不同的值。
- [组合可迭代对象：zip](/home-assistant/template-functions/zip/index.md)：将多个可迭代对象按位置配对，压缩成一个元组列表。
- [Unicode 码点：ord](/home-assistant/template-functions/ord/index.md)：返回单个字符的 Unicode 码点。

### 标签（`label`）

这些模板函数让您可以操作 Home Assistant 中的标签。标签是您可以分配给实体、设备和区域以进行组织的标记。使用这些函数查询标签、查找具有特定标签的项目，并构建对已标记项目组进行操作的自动化。

- [获取标签 ID：label_id](/home-assistant/template-functions/label_id/index.md)：返回给定标签名称对应的标签 ID。
- [获取标签描述：label_description](/home-assistant/template-functions/label_description/index.md)：根据标签 ID 返回标签的描述。
- [获取标签名称：label_name](/home-assistant/template-functions/label_name/index.md)：根据标签 ID 返回标签的名称。
- [获取带有标签的区域：label_areas](/home-assistant/template-functions/label_areas/index.md)：返回已分配特定标签的区域 ID 列表。
- [获取带有标签的设备：label_devices](/home-assistant/template-functions/label_devices/index.md)：返回已分配特定标签的设备 ID 列表。
- [获取带有标签的实体：label_entities](/home-assistant/template-functions/label_entities/index.md)：返回被分配了特定标签的实体 ID 列表。
- [获取所有标签：labels](/home-assistant/template-functions/labels/index.md)：返回所有标签 ID 的列表，或分配给特定实体、设备或区域的标签。

### 数学（`math`）

这些模板函数为您的模板提供数学运算。从基本的算术辅助函数到三角函数、统计和数值约束，它们让您能够对传感器数据、跨房间的平均值等进行计算。

- [按位 OR：bitwise_or](/home-assistant/template-functions/bitwise_or/index.md)：对两个值执行按位 OR 运算。
- [按位异或：bitwise_xor](/home-assistant/template-functions/bitwise_xor/index.md)：对两个值执行按位异或（XOR，exclusive OR）运算。
- [按位与：bitwise_and](/home-assistant/template-functions/bitwise_and/index.md)：对两个值执行按位与运算。
- [测试是否能被整除：divisibleby](/home-assistant/template-functions/divisibleby/index.md)：测试一个数字是否能被另一个数字整除。
- [测试是否为偶数：even](/home-assistant/template-functions/even/index.md)：测试一个数字是否为偶数。
- [对数：log](/home-assistant/template-functions/log/index.md)：返回一个值的对数，可指定底数（默认为自然对数）。
- [反余弦：acos](/home-assistant/template-functions/acos/index.md)：返回一个值的反余弦（arc cosine），单位为弧度。
- [反正切（逆正切）：atan](/home-assistant/template-functions/atan/index.md)：返回一个值的反正切（逆正切），单位为弧度。
- [反正弦（逆正弦）：asin](/home-assistant/template-functions/asin/index.md)：返回某个值的反正弦（逆正弦），单位为弧度。
- [将数值限制（钳制）在范围内：clamp](/home-assistant/template-functions/clamp/index.md)：将数值限制在最小值和最大值之间。
- [绝对值：abs](/home-assistant/template-functions/abs/index.md)：返回一个数字的绝对值。
- [欧拉数：e](/home-assistant/template-functions/e/index.md)：数学常数 e（欧拉数），约等于 2.71828。
- [平方根：sqrt](/home-assistant/template-functions/sqrt/index.md)：返回一个值的平方根。
- [平均值（算术平均）：average](/home-assistant/template-functions/average/index.md)：计算一组数值的算术平均值。
- [奇数测试：odd](/home-assistant/template-functions/odd/index.md)：测试一个数字是否为奇数。
- [四象限反正切：atan2](/home-assistant/template-functions/atan2/index.md)：返回 y/x 的四象限反正切值，单位为弧度。
- [统计中位数：median](/home-assistant/template-functions/median/index.md)：计算一组数值的统计中位数（中间值）。
- [统计众数：statistical_mode](/home-assistant/template-functions/statistical_mode/index.md)：返回一组值中出现频率最高的值。
- [循环折返数值：wrap](/home-assistant/template-functions/wrap/index.md)：在给定范围内对数值进行循环折返。
- [余弦：cos](/home-assistant/template-functions/cos/index.md)：返回以弧度表示的值的余弦。
- [在范围之间重新映射数值：remap](/home-assistant/template-functions/remap/index.md)：将一个数值从一个数字范围重新映射到另一个范围，支持可选的步进和边界处理。
- [正切：tan](/home-assistant/template-functions/tan/index.md)：返回以弧度给出的值的正切。
- [正弦：sin](/home-assistant/template-functions/sin/index.md)：返回以弧度表示的值的正弦。
- [最大值：max](/home-assistant/template-functions/max/index.md)：返回一组值中的最大值。
- [最小值：min](/home-assistant/template-functions/min/index.md)：返回一组值中的最小值。
- [Pi: pi](/home-assistant/template-functions/pi/index.md)：数学常数 pi，约等于 3.14159。
- [Tau: tau](/home-assistant/template-functions/tau/index.md)：数学常数 tau（2 \* pi），约为 6.28318。

### 正则表达式（`regex`）

这些模板函数让您可以使用正则表达式搜索、匹配和转换文本。当您需要提取字符串的特定部分、验证格式或替换传感器值中的模式时，可以使用它们。

- [测试字符串是否包含模式：search](/home-assistant/template-functions/search/index.md)：检查字符串中任意位置是否包含正则表达式模式的模板测试。
- [测试字符串是否匹配模式：match](/home-assistant/template-functions/match/index.md)：模板测试，检查字符串是否在开头匹配正则表达式。
- [查找所有正则表达式匹配：regex_findall](/home-assistant/template-functions/regex_findall/index.md)：查找字符串中正则表达式模式的所有匹配项，并以列表形式返回。
- [查找指定索引处的正则表达式匹配：regex_findall_index](/home-assistant/template-functions/regex_findall_index/index.md)：查找正则表达式模式的所有匹配项，并返回指定索引处的匹配。
- [匹配正则表达式模式：regex_match](/home-assistant/template-functions/regex_match/index.md)：测试字符串是否在开头匹配正则表达式模式。
- [使用正则表达式模式替换：regex_replace](/home-assistant/template-functions/regex_replace/index.md)：替换字符串中所有匹配正则表达式模式的内容。
- [搜索正则表达式模式：regex_search](/home-assistant/template-functions/regex_search/index.md)：在字符串中的任意位置搜索正则表达式模式。

### 修复（`repairs`）

这些模板函数让您可以读取 Home Assistant 标记的修复问题。使用它们构建仪表盘或通知，以呈现需要您关注的问题。

- [获取所有修复问题：issues](/home-assistant/template-functions/issues/index.md)：返回 Home Assistant 中所有当前的修复问题，包括已忽略的问题。
- [获取特定的修复问题：issue](/home-assistant/template-functions/issue/index.md)：按集成域和问题 ID 返回特定修复问题；如果不存在，则返回 None。

### 状态（`state`）

这些模板函数让您可以访问和检查实体的状态。它们是 Home Assistant 中大多数模板逻辑的基础，让您能够读取传感器值、检查设备的开或关状态，并对智能家居中的变化做出反应。

- [测试实体状态：is_state](/home-assistant/template-functions/is_state/index.md)：测试实体（entity）是否处于特定状态。
- [测试状态属性：is_state_attr](/home-assistant/template-functions/is_state_attr/index.md)：测试实体（entity）的特定属性是否具有给定值。
- [查找最近的实体：closest](/home-assistant/template-functions/closest/index.md)：查找距离给定位置、家庭或其他实体最近的实体。
- [获取翻译后的属性值：state_attr_translated](/home-assistant/template-functions/state_attr_translated/index.md)：返回实体（entity）状态中特定属性的翻译后的值。
- [获取翻译后的状态：state_translated](/home-assistant/template-functions/state_translated/index.md)：以您配置的语言返回实体的翻译后状态值。
- [获取实体状态：states](/home-assistant/template-functions/states/index.md)：返回实体的状态值，或让你遍历所有实体状态。
- [获取状态属性：state_attr](/home-assistant/template-functions/state_attr/index.md)：从实体的状态中返回特定属性的值。
- [计算距离：distance](/home-assistant/template-functions/distance/index.md)：计算两点之间或从家出发的距离，单位为公里或英里。
- [检查实体是否有值：has_value](/home-assistant/template-functions/has_value/index.md)：测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。
- [将组展开为实体：expand](/home-assistant/template-functions/expand/index.md)：将组和地理位置区域展开为单个实体状态对象的列表。

### 字符串（`strings`）

这些模板函数帮助您格式化、转换和塑造文本。使用它们构建友好的消息、清理传感器值，或为仪表盘和通知准备文本。

- [按行宽换行文本：wordwrap](/home-assistant/template-functions/wordwrap/index.md)：通过插入换行符，将文本按给定的行宽进行换行。
- [标记为安全 HTML：safe](/home-assistant/template-functions/safe/index.md)：将字符串标记为安全 HTML，使后续的 escape 过滤器对其不做更改。
- [对值进行 URL 编码：urlencode](/home-assistant/template-functions/urlencode/index.md)：对由值组成的字典进行 URL 编码，以便在 HTTP 请求中使用。
- [将 URL 转换为 HTML 链接：urlize](/home-assistant/template-functions/urlize/index.md)：将纯文本 URL 转换为 HTML 链接。
- [将列表连接为字符串：join](/home-assistant/template-functions/join/index.md)：将值列表连接为单个字符串，每个元素之间使用分隔符。
- [将数字转换为序数词：ordinal](/home-assistant/template-functions/ordinal/index.md)：将数字转换为其序数词字符串表示形式（1st、2nd、3rd 等等）。
- [将文本截断到指定长度：truncate](/home-assistant/template-functions/truncate/index.md)：将字符串截断到给定长度，如果字符串被缩短则追加省略号。
- [将字典转换为 HTML 属性：xmlattr](/home-assistant/template-functions/xmlattr/index.md)：将字典转换为 XML/HTML 属性字符串。
- [将字节大小格式化为人类可读格式：filesizeformat](/home-assistant/template-functions/filesizeformat/index.md)：将字节数格式化为人类可读的文件大小字符串，例如 1.2 MB。
- [美化输出值：pprint](/home-assistant/template-functions/pprint/index.md)：以易读的格式美化输出值，便于调试模板。
- [强制转义 HTML 字符：forceescape](/home-assistant/template-functions/forceescape/index.md)：转义 HTML 特殊字符，即使字符串已被标记为安全。
- [去除 HTML 标签：striptags](/home-assistant/template-functions/striptags/index.md)：从字符串中移除所有 HTML/XML 标签，仅保留文本内容。
- [去除空白字符：trim](/home-assistant/template-functions/trim/index.md)：去除字符串开头和结尾的空白字符（或指定字符）。
- [首字母大写：capitalize](/home-assistant/template-functions/capitalize/index.md)：将字符串的首字符转换为大写，并将其余字符转换为小写。
- [缩进文本：indent](/home-assistant/template-functions/indent/index.md)：按给定的空格数缩进文本，并可为第一行和空行提供选项。
- [替换字符串中的内容：replace](/home-assistant/template-functions/replace/index.md)：将子字符串的所有出现替换为另一个字符串。
- [统计文本中的单词数：wordcount](/home-assistant/template-functions/wordcount/index.md)：统计字符串中的单词数量。
- [在字段中居中文本：center](/home-assistant/template-functions/center/index.md)：将字符串在给定宽度的字段中居中，并用空格填充。
- [转换为 slug 格式：slugify](/home-assistant/template-functions/slugify/index.md)：将字符串转换为 slug 格式，可指定分隔符字符。
- [转换为标题格式：title](/home-assistant/template-functions/title/index.md)：将字符串转换为标题格式，将每个单词的首字母大写。
- [转换为大写：upper](/home-assistant/template-functions/upper/index.md)：将字符串中的所有字符转换为大写。
- [转换为小写：lower](/home-assistant/template-functions/lower/index.md)：将字符串中的所有字符转换为小写。
- [转义 HTML 字符：escape](/home-assistant/template-functions/escape/index.md)：转义字符串中的 HTML 特殊字符，使其以字面文本形式显示。
- [Printf 风格的字符串格式化：format](/home-assistant/template-functions/format/index.md)：使用 %s、%d、%f 等 printf 风格的占位符格式化字符串。

### 类型转换（`type`）

这些模板函数在文本、数字和其他类型之间转换值，并让您可以检查值当前的类型。每当您需要将传感器状态转换为数字进行数学运算，或在处理数据之前验证其结构时，都可以使用它们。

- [测试类字符串：string_like](/home-assistant/template-functions/string_like/index.md)：测试一个值是否为字符串、bytes 或 bytearray。
- [测试是否可调用：callable](/home-assistant/template-functions/callable/index.md)：测试一个值是否可调用（即函数或方法）。
- [测试是否可迭代：iterable](/home-assistant/template-functions/iterable/index.md)：测试一个值是否可迭代。
- [测试是否为 false：false](/home-assistant/template-functions/false_test/index.md)：测试某个值是否为 false。
- [测试是否为 float：float](/home-assistant/template-functions/float_test/index.md)：测试某个值是否为浮点数类型。
- [测试是否为布尔值：boolean](/home-assistant/template-functions/boolean_test/index.md)：测试某个值是否为布尔类型。
- [测试是否为集合：set](/home-assistant/template-functions/set_test/index.md)：测试一个值是否为集合（set）。
- [测试是否为真：true](/home-assistant/template-functions/true_test/index.md)：测试一个值是否为 true。
- [测试是否为整数：integer](/home-assistant/template-functions/integer_test/index.md)：测试某个值是否为整数类型。
- [测试是否为字符串：string](/home-assistant/template-functions/string_test/index.md)：测试一个值是否为字符串类型。
- [测试是否未定义：undefined](/home-assistant/template-functions/undefined/index.md)：测试变量是否未定义。
- [测试是否已定义：defined](/home-assistant/template-functions/defined/index.md)：测试某个变量是否已定义（而非未定义）。
- [测试是否在序列中：in](/home-assistant/template-functions/in_test/index.md)：测试某个值是否包含在序列中。
- [测试同一对象：sameas](/home-assistant/template-functions/sameas/index.md)：测试一个值是否与另一个值是同一对象（同一性检查）。
- [测试值是否为数字：is_number](/home-assistant/template-functions/is_number/index.md)：测试某个值是否可以转换为有限数字。
- [对数字进行四舍五入：round](/home-assistant/template-functions/round/index.md)：使用多种舍入方法将数值四舍五入到指定的小数位数。
- [获取值的类型：typeof](/home-assistant/template-functions/typeof/index.md)：以字符串形式返回值的类型名称。
- [设置默认值：default](/home-assistant/template-functions/default/index.md)：如果变量未定义，则提供回退值。可选地还会替换 none、空值和 false 值。
- [数值相乘：multiply](/home-assistant/template-functions/multiply/index.md)：将数值乘以指定的量，转换失败时可返回可选的默认值。
- [为数值添加：add](/home-assistant/template-functions/add/index.md)：将指定的数值加到一个数值上，如果转换失败可返回可选的默认值。
- [序列化为 JSON：tojson](/home-assistant/template-functions/tojson/index.md)：将值序列化为 JSON 格式的字符串。
- [要求值已定义：is_defined](/home-assistant/template-functions/is_defined/index.md)：如果值未定义则强制产生模板错误，确保变量在使用前已存在。
- [转换为布尔值：bool](/home-assistant/template-functions/bool/index.md)：将值转换为布尔值（true/false），并可在转换失败时提供可选的默认值。
- [转换为浮点数：float](/home-assistant/template-functions/float/index.md)：将值转换为浮点数，转换失败时可返回可选的默认值。
- [转换为列表：list](/home-assistant/template-functions/list/index.md)：将值转换为列表。
- [转换为整数：int](/home-assistant/template-functions/int/index.md)：将值转换为整数，转换失败时可返回可选的默认值。
- [转换为字符串：string](/home-assistant/template-functions/string/index.md)：将一个值转换为其字符串表示形式。
- [sequence 测试](/home-assistant/template-functions/sequence/index.md)：测试一个值是否为序列（sequence，列表、元组、字符串或字典）。
- [Test if list: list](/home-assistant/template-functions/list_test/index.md)：测试一个值是否为列表。
- [Test if mapping: mapping](/home-assistant/template-functions/mapping/index.md)：测试一个值是否为映射（mapping，字典）。
- [Test if none: none](/home-assistant/template-functions/none/index.md)：测试一个值是否为 None。
- [Test if number: number](/home-assistant/template-functions/number_test/index.md)：测试一个值是否为数字（整数或浮点数）。
- [Test if timedelta: timedelta](/home-assistant/template-functions/timedelta_test/index.md)：测试某个值是否为 timedelta。
- [Test if tuple: tuple](/home-assistant/template-functions/tuple_test/index.md)：测试一个值是否为元组（tuple）。
