---
sidebar_position: 9
id: settings
title: 配置
sidebar_label: 配置
---

由内容编辑器管理的键/值参数系统，无需编写代码。

## 简介

**配置** 是一个键/值参数系统，由后台中的内容编辑器管理——专为网站上经常变化或因语言而异的值而设计（例如：电话号码、地址、社交网络链接、徽标图像），无需修改代码。

涉及后台中的三个表单：

- **类型**（`configuration_parameter_type`）
- **参数**（`configuration_parameter`）
- **配置**（`configuration`）

## 类型

定义参数接受的值类型。它只有 **代码**（`code`）和 **名称**（`name`）。默认已创建：

| 代码 | 名称 |
|---|---|
| `boolean` | 布尔值 |
| `number` | 数字 |
| `image` | 图像 |
| `color` | 颜色 |
| `text` | 文本 |
| `html` | HTML |

## 参数

定义一个配置“键”——**代码**（`code`，在代码中用于获取值）、**描述**和**类型**（上述哪种类型）。例如：一个类型为文本的 `phone-number` 参数。

## 配置

是某个参数针对特定**语言**的**值**——根据参数类型，为**值**（`value`，文本）或**图像**（`value_img`）。

### 无语言值（通用回退）

如果某条配置的**语言**字段留空，该值将作为**所有未为该参数定义自身值的语言的回退值**。这样可以避免在每个语言中分别重复相同的值（例如：在所有语言中都相同的电话号码）——只需在不关联语言的情况下定义一次，并且仅在确实不同的地方为特定语言定义一个值。

## 通过代码

类 `website/src/common/Cluar.js` 提供了读取配置的函数：

- `Cluar.configuration(parametro)` — 获取当前语言中某个参数的值；如果该语言没有值，则使用无语言值（回退）；如果两者都没有，则返回参数本身的名称（便于快速发现缺失的配置）。
- `Cluar.configurationNumber(parametro)` — 相同，但将值转换为数字（如果不是数字则为 0）。
- `Cluar.configurationMultilines(parametro)` — 相同，但将换行符转换为 `<br>`。

## 下一步

查看[翻译](/docs/academy/cluar/translations)。