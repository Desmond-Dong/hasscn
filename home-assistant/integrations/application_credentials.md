> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Application credentials

**Application credentials**（应用凭据）集成 供使用 OAuth2 将您的账户关联到 Home Assistant 的集成使用。最常见且首选的方式是使用 Home Assistant Link 进行账户关联，但并非所有云服务提供商都支持该方式，因此集成可以改用 Application Credentials。此外，如果用户愿意，也可以使用 Application Credentials 代替 Home Assistant Link 的账户关联。

## 自动设置

一些集成（例如 [Google Calendar](/home-assistant/integrations/google/index.md)）会在添加集成的过程中自动创建应用凭据。

## 查看已存储的应用凭据

1. 前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 在右上角，选择三个点的 \[mdi:dots-vertical] 菜单，然后选择 **Application credentials**。

   ![设备和服务的溢出菜单](/home-assistant/images/integrations/application_credentials/devices-and-services-menu.png)

   ![应用凭据列表](/home-assistant/images/integrations/application_credentials/application-credentials.png)

## 手动设置

一些集成不支持云关联。它们会在首次设置时提示您设置 Application Credentials。您也可以按照以下步骤手动输入凭据：

1. 从云服务提供商处获取 OAuth _Client ID_（客户端 ID）和 _Client Secret_（客户端密钥）。相关集成应该有针对此步骤的具体说明。

2. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

3. 在右上角，选择三个点的 \[mdi:dots-vertical] 菜单，然后选择 **Application credentials**。

4. 选择该集成，输入一个 _Name_（名称）以及您的 OAuth _Client ID_ 和 _Client Secret_。

5. 保存凭据。

   ![手动设置](/home-assistant/images/integrations/application_credentials/application-credential-setup.png)

6. 然后您可以前往 **Integrations**（集成）页面并设置该集成。

## 删除应用凭据

要删除某个应用凭据（例如因为您创建了新的凭据），请按照以下步骤操作：

1. 前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

   ![设备和服务的溢出菜单](/home-assistant/images/integrations/application_credentials/devices-and-services-menu.png)

2. 在右上角，选择三个点的 \[mdi:dots-vertical] 菜单，然后选择 **Application credentials**。

3. 从列表中选择该凭据，选择三个点的 \[mdi:dots-vertical] 菜单，然后选择 **Delete**（删除）。

   ![应用凭据列表](/home-assistant/images/integrations/application_credentials/application-credential_delete.png)
