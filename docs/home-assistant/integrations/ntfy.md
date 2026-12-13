---
title: ntfy
ha_release: 2025.5
ha_domain: ntfy
ha_integration_type: service
ha_category:
  - Push notifications
ha_iot_class: Cloud Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@tr4nt0r'
ha_platforms:
  - diagnostics
  - event
  - notify
  - sensor
  - update
description: 将 ntfy 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ntfy

**ntfy** 集成 允许在 [ntfy.sh](https://ntfy.sh/) 或其他 ntfy 服务上发布推送通知。

## 关于 ntfy

**ntfy** 是一个简单的基于 HTTP 的发布-订阅通知服务，允许您向手机或桌面设备发送通知。官方的 [ntfy](https://ntfy.sh/) 服务还提供额外功能，例如通过电子邮件发送通知，或使用文本转语音朗读消息的电话通知。由于 ntfy 是 100% 开源的，您可以选择使用其他公共 ntfy 服务，甚至自行托管实例。

## 此集成的用途

ntfy 集成可用于通过 [ntfy](https://ntfy.sh/) 服务器发送和接收消息。例如，从 Home Assistant 向您的手机发送通知，或从脚本向 Home Assistant 发送消息。

## 前提条件

1. **服务 URL**

    要设置 **ntfy** 集成，您需要想要使用的 ntfy 服务的 URL。

    - 官方 ntfy 服务请使用 `https://ntfy.sh`。
    - 提供其他公共 ntfy 服务或您自托管实例的 URL（例如 `https://your-ntfy-instance.com`）。

2. **身份验证（可选）**

    根据服务器是否配置了访问控制，某些主题可能受到读写保护，只有拥有正确凭据的用户才能订阅或发布消息。

    **ntfy** 集成使用**访问令牌（access token）**身份验证来访问受保护的主题。当您提供 ntfy 用户名和密码时，Home Assistant 会自动生成并使用访问令牌进行身份验证。

3. **添加主题**

    要设置通知主题，请选择 **[mdi:plus] 添加主题**，然后在提示时选择您之前配置的 ntfy 服务。

    您现在可以选择以下选项之一：

    - 选择 **输入主题** 以添加新主题。可以从 ntfy 应用或 ntfy 服务网站获取**现有主题名称**，只需将主题名称复制并粘贴到配置中即可。
    - 选择 **生成主题名称**，让集成自动生成一个**随机主题名称**。

    对要添加的每个主题重复这些步骤。

:::note
主题可能没有密码保护，因此请选择一个不易被猜到的名称。如果您要发送敏感信息，请考虑保留该主题并限制其访问。
:::

## 配置

要将 ntfy service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ntfy)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ntfy) 按钮。

- 搜索 **ntfy** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`"Service URL"`**：ntfy 服务的地址。默认为 `https://ntfy.sh`。
- **`"Verify SSL certificate"`**：启用 SSL 证书验证以确保连接安全。
- **`"Username (optional)"`**：访问受保护的 ntfy 主题所需的用户名。
- **`"Password (optional)"`**：与所提供用户名对应的密码，用于身份验证。

## 主题配置参数

每个主题子条目提供以下配置参数：

- **`"Topic"`**：主题的名称。
- **`"Display name (optional)"`**：用于替代主题名称显示的替代名称。这有助于更轻松地识别名称复杂或难以阅读的主题。

### 主题选项

每个主题都提供以下可选配置选项，用于在 Home Assistant 订阅该主题时筛选接收到的消息。过滤器仅适用于[事件实体](#events)。

- **`"Filter by priority"`**：包含匹配任一所选优先级的消息。如果未选择任何优先级，则默认包含所有消息。
- **`"Filter by tags"`**：仅包含拥有所有所选标签的消息。
- **`"Filter by title"`**：包含标题与指定文本完全匹配的消息。
- **`"Filter by message content"`**：包含内容与指定文本完全匹配的消息。

## 支持的功能

### 通知器

**ntfy** 集成会为每个已配置的主题添加一个带有相关通知 实体 的 设备。要发布通知，您可以使用 `notify.send_message` 动作。有关通知的使用，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

<details>
<summary>YAML 配置示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: notify.send_message
  data:
    message: "Reminder: Have you considered frogs?"
  target:
    entity_id: notify.mytopic
```

</details>

</details>

### 事件

系统会为每个已配置的主题创建一个 事件 实体。这些实体订阅各自的主题，并实时接收来自 **ntfy** 服务的通知。每个事件实体通过其属性公开通知的完整内容。这些属性包括链接、附件、标签和其他元数据。

您可以在自动化中使用 事件 实体。例如，在 Home Assistant 中触发动作，或将通知转发到其他设备以进行进一步处理或提醒。

<details>
<summary>YAML 配置示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  triggers:
    - trigger: numeric_state
      entity_id:
        - event.mytopic
      attribute: priority
      above: 4
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Received new ntfy notification"
```

</details>

</details>

### 传感器

**ntfy** 集成会添加一个代表该服务的设备，以及显示您的使用统计信息和当前账户限额的各种传感器。

#### 📊 消息统计

- **已发布的消息**
  - **描述**：今天发送的消息总数。
- **剩余消息数**
  - **描述**：在达到每日限额之前仍可发送的消息数量。
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
- **消息使用限额**
  - **描述**：账户每天允许发送的最大消息数量。
  - **类别**：诊断
- **消息过期时长**
  - **描述**：已发布的消息在自动删除前的缓存时长。
  - **类别**：诊断

#### ✉️ 电子邮件统计

- **已发送的电子邮件**
  - **描述**：今天发送的电子邮件通知数量。
- **剩余电子邮件数**
  - **描述**：今天仍可发送的电子邮件通知数量。
  - **备注**：默认禁用
- **电子邮件使用限额**
  - **描述**：账户每天电子邮件通知的限额。
  - **类别**：诊断

#### 📞 电话统计

- **已拨打的电话**
  - **描述**：今天拨打的电话提醒总数。
- **剩余电话数**
  - **描述**：今天仍可拨打的电话提醒数量。
  - **备注**：默认禁用
- **电话使用限额**
  - **描述**：账户每天允许拨打电话提醒的最大数量。
  - **类别**：诊断

#### 🔒 保留主题

- **保留主题**
  - **描述**：当前分配给该账户的保留主题数量。
- **剩余保留主题数**
  - **描述**：仍可保留的主题数量。
  - **备注**：默认禁用
- **保留主题限额**
  - **描述**：账户允许的最大保留主题数量。
  - **类别**：诊断

#### 📎 附件统计

- **附件存储**
  - **描述**：文件附件当前占用的存储空间。
- **剩余附件存储**
  - **描述**：可用于附件的剩余存储容量。
  - **备注**：默认禁用
- **附件存储限额**
  - **描述**：为附件分配的总存储配额。
- **附件过期时长**
  - **描述**：附件在自动删除前的保留时长。
  - **类别**：诊断
- **附件文件大小限制**
  - **描述**：单个附件文件允许的最大大小。
  - **类别**：诊断
- **附件带宽限制**
  - **描述**：上传和下载附件的每日带宽上限。
  - **类别**：诊断

#### ⭐ 账户

- **订阅级别**
  - **描述**：当前分配给 ntfy 账户的订阅计划。
  - **类别**：诊断

### 更新

对于自托管的 **ntfy** 实例，Home Assistant 会创建一个更新实体，显示 **ntfy** 何时有新版本可供下载。要执行更新，请参阅官方[文档](https://docs.ntfy.sh/)。

#### 前提条件

- **ntfy** 版本 2.17.0 或更高
- 在实例上配置了具有**管理员**权限的用户

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

该集成每 15 分钟从 **ntfy.sh**（或您自己的 ntfy 实例）获取数据，以更新使用统计信息传感器。

## 已知限制

**ntfy** 有各种速率和使用限制。官方 [ntfy.sh](https://ntfy.sh/) 服务允许**一次突发最多 60 条消息**，**每 5 秒补充一条消息**（即 60 条消息的完整容量在 5 分钟内补充完毕）。

其他使用限制取决于您的账户级别。要查看当前限额，请前往 [**Account → Usage**](https://ntfy.sh/account)。

使用其他 **ntfy** 服务时，限制可能有所不同。如果您使用的是自托管实例，可以配置更高的限制或完全禁用它们。

## 故障排除

**ntfy** 集成依赖活动的互联网连接与 ntfy 服务通信。如果遇到问题，请验证您的网络连接是否稳定以及 ntfy 服务是否可访问。此外，ntfy 服务本身也可能出现停机，无论是意外停机还是计划维护。

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，并在问题再次出现时立即停止调试日志（*调试日志文件将自动开始下载*）。此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

可以通过以下步骤移除此集成：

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
