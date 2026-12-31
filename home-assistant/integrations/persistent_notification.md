> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Persistent Notification

**持久通知**（Persistent Notification）集成 可用于在前端显示一条通知，该通知需要由用户手动关闭。

<p class='img'>
  <img src='/home-assistant/images/screenshots/persistent-notification.png' />
</p>

<a id="automation"></a>

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/index.md)以查看来自其他集成的触发器。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/index.md)。

## 用作通知器

当 [Notify 集成](/home-assistant/integrations/notify/index.md) 加载后，持久通知也可以用作预配置的通知器（notifier）。它以 `notify.persistent_notification` 的形式提供。这让你可以在需要通知器的功能中使用它，例如 [notify 动作组](/home-assistant/integrations/group/index.md#notify-action-groups) 或 [Alert 集成](/home-assistant/integrations/alert/index.md)。

你可以在 `data` 中放置以下属性以实现扩展功能：

- `notification_id`：如果提供了通知 ID，当已存在具有该 ID 的通知时，它将覆盖该通知。
