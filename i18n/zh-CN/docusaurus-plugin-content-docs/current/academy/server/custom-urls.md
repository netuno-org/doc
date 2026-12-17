---
id: custom-urls
title: 自定义 URL 和主机
sidebar_label: 自定义 URL 和主机
---

## 简介

Netuno 允许更改默认地址，例如：

- 管理界面的地址，`admin`。
- 公共文件的地址，如图像、CSS 和 JS，`public`。
- REST API 服务的地址，`services`。
- MCP 协议端点的地址，`mcp`。

## URL

在正在开发的应用中，导航到环境配置文件。在此示例中，我们将使用位于以下位置的环境开发文件：

- 📂 `config/_development.json`

检查是否尚不存在 URL 配置；如果不存在，请在配置文件末尾添加 URL 配置参数（JSON 格式），例如：

```json
{
    ...
    "url": {
        "admin": "/admin/",
        "public": "/public/",
        "services": "/api/",
        "mcp": "/mcp/"
    },
    ...
}
```

#### admin

定义管理界面 URL 地址的前缀，默认仅为 `/`。

#### public

定义公共静态文件（如图像、CSS 样式和 JavaScript 代码）的 URL 地址前缀，默认为 `/public`。

#### services

定义 REST API Web 服务的初始 URL 地址，默认为 `/services`。

#### mcp

定义 MCP 协议 Web 端点的初始 URL 地址，默认为 `/mcp`。

## 主机

在正在开发的应用中，导航到环境配置文件。在此示例中，我们将使用位于以下位置的环境开发文件：

- 📂 `config/_development.json`

检查是否尚不存在主机（域名）配置；如果不存在，请在配置文件末尾添加主机配置参数（JSON 格式），例如：

- 如果只有一个主机，请使用字符串作为值：

```json
{
    ...
    "host": "wodexiangmu.com",
    ...
}
```

- 如果有多个主机，请使用字符串数组作为值：

```json
{
    ...
    "host": [
        "wodexiangmu.com",
        "www.wodexiangmu.com"
    ],
    ...
}
```

这样便定义了应用的全局主机/域名；任何使用这些主机之一到达 Netuno 的请求都将由该应用处理。

还可以为 Netuno 提供的每种全局服务服务器类型定义特定的主机/域名，例如：

```json
{
    ...
    "host": {
        "admin": "admin.wodexiangmu.com",
        "services": ["api.wodexiangmu.com", "services.wodexiangmu.com"],
        "mcp": "mcp.wodexiangmu.com"
    },
    ...
}
```

如果只有一个主机/域名，请使用字符串类型的值；如果有多个主机/域名，请使用字符串数组；两者均受支持。

#### admin

定义管理界面地址的域名或主机地址。

#### services

定义 REST API Web 服务地址的域名或主机地址。

#### mcp

定义 MCP 协议端点地址的域名或主机地址。

## 结论

自定义 URL 很重要，既可以让它更直观，也可以让它更复杂并提高安全性。

将应用与特定主机或域名关联，可以改善访问管理和可用性。

例如，可以在管理地址中添加由随机字符序列组成的前缀，这样只有知道该前缀的人才能访问该地址，从而增加访问难度并避免攻击。