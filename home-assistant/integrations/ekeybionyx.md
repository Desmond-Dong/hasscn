> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# ekey bionyx

**ekey bionyx** 集成 允许 Home Assistant 接收来自你的 [ekey 指纹读取器](https://www.ekey.net) 的事件。

## 前提条件

- **ekey bionyx** 应用。
- 需要在应用中把 ekey 设备设置为 **plus 模式**。
- 需要在应用中启用 ekey bionyx 第三方 API。

![启用 ekey bionyx 第三方 API](/home-assistant/images/integrations/ekeybionyx/activate_third_party_api.png)

## 配置

要将 ekey bionyx hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ekeybionyx)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ekeybionyx) 按钮。

- 搜索 **ekey bionyx** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

:::tip
设置 集成 时，优先使用本地 IP 而不是域名，因为这样事件响应会更及时。
:::

添加 集成 后，打开 ekey 应用，并将事件分配给你想用作触发器的指纹。

## 支持的功能

**ekey bionyx** 集成 提供以下实体。

### 事件

设置期间定义的功能在 Home Assistant 中表示为事件。你可以将这些事件用作自动化中的触发器。

## 限制

- ekey 集成 每个 ekey 系统仅允许五个功能。
- 你不能将多个 Home Assistant 实例关联到同一个 ekey 系统。

## 移除集成

考虑到令牌的有效期有限，要干净地重置与 Home Assistant 的连接，你有两种选择：

- 在 Home Assistant 中删除 集成，再次设置它（触发删除流程），然后在命名功能的步骤中止。
- 在 Home Assistant 中删除 集成，然后在 ekey 应用中禁用并重新启用第三方 API（这会重置所有功能和 webhooks，即使在 Home Assistant 之外也是如此）。
