---
title: Windows
description: 在 Windows 计算机上通过虚拟机运行 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
installation_type: windows
search: false
---

# Windows

在 Windows 计算机上，Home Assistant 运行在虚拟机中。您的计算机继续运行 Windows，而 Home Assistant Operating System 在其旁边的虚拟机中运行。

如果您想将计算机专用于 Home Assistant，请改为直接在其上安装 Home Assistant Operating System。具体步骤请参阅 [Generic x86-64](/home-assistant/installation/generic-x86-64/)。

## 安装 Home Assistant Operating System

前提条件：

- Windows 计算机上受支持的虚拟机管理程序（hypervisor）：VirtualBox、VMware Workstation 或 Hyper-V。

### 下载合适的镜像

- [VirtualBox][vdi] (.vdi)
- [VMware Workstation][vmdk] (.vmdk)
- [Hyper-V][vhdx] (.vhdx)

下载镜像后，请先解压镜像再继续。

### 创建并配置虚拟机

创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，您可以稍后增加这些资源。

虚拟机至少需要以下资源：

- 内存：2 GB RAM
- 处理器：2 个 vCPU

要创建虚拟机，请按照您所使用的虚拟机管理程序的说明操作：

### 启动您的虚拟机

1. 启动虚拟机。
   - 结果：Home Assistant Operating System 启动。这可能需要几分钟时间。
2. 在您计算机的浏览器中，转到 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>。

:::note
如果您运行的是较旧版本的 Windows，或者网络配置较为严格，您可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X`（将 X.X.X.X 替换为您虚拟机的 IP 地址）访问 Home Assistant。
:::

Home Assistant Operating System 已安装并可访问后，您可以继续进行入门引导（onboarding）。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

    </div>
</a>

[vmdk]: https://github.com/home-assistant/operating-system/releases/download//haos_ova-.vmdk.zip
[vhdx]: https://github.com/home-assistant/operating-system/releases/download//haos_ova-.vhdx.zip
[vdi]: https://github.com/home-assistant/operating-system/releases/download//haos_ova-.vdi.zip
