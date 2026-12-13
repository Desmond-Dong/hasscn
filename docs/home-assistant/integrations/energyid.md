---
title: EnergyID
ha_domain: energyid
ha_release: 2025.12
ha_integration_type: service
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@JrtPec'
  - '@Molier'
ha_platforms:
  - sensor
description: 将 EnergyID 集成到 Home Assistant 以将传感器数据发送到 EnergyID 平台的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# EnergyID

**EnergyID** 集成 将你的 Home Assistant 连接到 [EnergyID](https://www.energyid.eu/)，这是一个用于能源监控和优化的云平台。
此集成会上传你的 Home Assistant 传感器数据，并为太阳能、电池、能源消耗等提供高级分析和性能跟踪。
它还可以接收 EnergyID 指令，并将每条指令公开为一个传感器，你可以在仪表盘和自动化中使用。

## 先决条件

1. 一个有效的 [EnergyID](https://www.energyid.eu/) 账户。

2. 从你的 EnergyID 门户生成的 **Provisioning Key**（预配密钥）和 **Provisioning Secret**（预配密钥密码）。这些凭据允许 Home Assistant 安全地连接到你的账户。

- 有关详细说明，请参阅[官方 EnergyID Home Assistant 文档](https://help.energyid.eu/en/apps/home-assistant/)。

## 配置

要将 EnergyID service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=energyid)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=energyid) 按钮。

- 搜索 **EnergyID** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

在设置过程中，系统会提示你输入以下信息：

- **`Provisioning Key`**：从你的 EnergyID 门户获取的 Provisioning Key。
- **`Provisioning Secret`**：与你的密钥关联的 Provisioning Secret，从你的 EnergyID 门户获取。

### 初始设置步骤

1. 添加集成后，输入你的 **Provisioning Key** 和 **Secret**。
    <p class='img'><img src='/home-assistant/images/integrations/energyid/image-2.png' alt="Screenshot of the EnergyID connection screen in Home Assistant, asking for Provisioning Key and Secret."/></p>
2. 如果这是你首次连接此 Home Assistant 实例，你将被引导至 EnergyID 网站。认领你的设备。此步骤会将你的 Home Assistant 实例关联到你的 EnergyID 账户中的特定记录（例如你的房屋）。
3. 认领设备后，设置会自动继续。
4. 可选：选择是否接收 EnergyID 指令。之后可以通过集成的选项更改此设置。更多信息，请参阅[接收指令](#receiving-directives)。

## 管理传感器映射

初始设置完成后，你可以管理哪些 Home Assistant 传感器向 EnergyID 发送数据。

1. 前往 [![Open **Settings > Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 找到 EnergyID 集成并选择 **Configure**。

在这里，你可以添加新的传感器映射。添加映射时，系统会要求你提供以下信息：

- **`Home Assistant sensor`**：从你的 Home Assistant 实例中选择要发送其数据的传感器实体。列表会自动筛选以建议合适的数值传感器。

<p class='img'><img src='/home-assistant/images/integrations/energyid/image-1.png' alt="Home Assistant 中 EnergyID 配置界面的截图，显示添加和管理传感器映射的选项。"/></p>

当你选择一个传感器时，其 `object_id`（实体 ID 中点之后的部分）将用作 **EnergyID Metric Key**（指标键）。例如，映射 `sensor.total_active_power` 将以键 `total_active_power` 向 EnergyID 发送数据。

## 接收指令

EnergyID 记录可以被授予访问指令的权限，这些指令会告诉你何时是消耗电力的好时机或坏时机。

指令对你的装置意味着什么由其提供方决定。
在以指令为基础构建自动化之前，请先查看 EnergyID 中该指令的描述。

当选项中的 **Receive EnergyID directives** 启用时，为你的记录授权的每条指令都会被自动发现（包括之后授予的指令），并公开为一个传感器。

传感器状态是五种时机之一：

- 非常糟糕的时机
- 糟糕的时机
- 中性
- 良好时机
- 非常良好的时机

`next_change` 和 `next_state` 属性会告诉你信号下一次何时变化以及变化为什么，这使它们成为便捷的自动化触发器。
传感器会在预定时间改变状态，而无需等待来自 EnergyID 的下一次更新。
当计划的最后一个时段处于活动状态时，`next_change` 是该时段结束的时刻，而 `next_state` 为空。

## 选项

要为 EnergyID 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 EnergyID 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Receive EnergyID directives`**：启用后，会为此记录可能访问的每条指令创建一个实体。禁用可再次移除这些指令实体。

## EnergyID 自动化示例

指令传感器每天会改变几次状态。你可以利用这些变化，在你的能源社区需要时运行电器。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在非常良好的时机运行洗碗机

当规划器变为非常良好的时机时启动洗碗机。

- **触发器**：状态
  - **实体**：My home Energy planner
  - **变为**：非常良好的时机
- **动作**：打开开关
  - **目标**：洗碗机

<details>
<summary>在最佳时机运行洗碗机的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run the dishwasher at a very good moment"
  triggers:
    - trigger: state
      entity_id: sensor.my_home_energy_planner
      to: very_good_moment
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
```

</details>

</details>

## 数据更新

传出测量数据使用基于推送的机制并采用批处理：

- 它监听已映射传感器上的 状态 变化。
- 当传感器的值发生变化时，新值和时间戳会被排队。
- 排队的数据会自动分批发送到 EnergyID。上传间隔由从 EnergyID 接收的策略决定（通常每 60 秒一次）。

这比传统的 轮询 更高效，因为它仅在出现新更新时才发送数据。

传入指令每 5 分钟通过 轮询 获取一次。

## 已知限制

- 指令访问权限在 EnergyID 中授予。集成仅接收你的记录已可用的指令，无法请求新的指令。
- 指令计划每 5 分钟轮询一次，因此在 EnergyID 中所做的更改最多可能需要 5 分钟才会出现在 Home Assistant 中。

## 使用场景

1. 将 Home Assistant 中的任何数据发送到 EnergyID，用于长期存储/绘图和详细分析。
2. 使用 EnergyID 的功能将你的能源使用情况与来自相似家庭的匿名数据进行比较，并生成详细报告。
3. 可找到更多 [EnergyID 的优势](https://help.energyid.eu/en/using-energyid/getting-started-with-energyid/)以及简要介绍。

## 故障排除

如果你在使用 EnergyID 集成时遇到问题，请尝试以下常规故障排除步骤：

### 数据未出现在 EnergyID 中

1. 验证你 Home Assistant 中关联的实体确实在更新，而不只是静止或过期的。并非所有实体都会频繁发送变化。
2. 确保你的实体在集成设置中已正确映射。
3. 尝试重新加载 EnergyID 集成，甚至尝试重新加载未在 EnergyID 中更新数据的实体所属的集成。
4. 务必检查 Home Assistant 日志中是否有任何错误或问题，或为集成开启调试以获取有关其工作情况的更多信息。[![Open **Settings > System > Logs** in your Home Assistant instance.](https://my.home-assistant.io/badges/logs.svg)](https://my.home-assistant.io/redirect/logs/)

## 移除集成

此集成遵循标准的集成移除流程。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
