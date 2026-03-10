---
title: langchain（简易）
date: 2026-03-10
tags:
  - LangChain
  - 大语言模型
  - 人工智能
  - Python
categories:
  - Python
---

# langchain（简易）

# 一、模型的调用

## 1.1分类

![](images/langchain/image1.png)

## 1.2非对话模型

![](images/langchain/image2.png)

## 1.3对话模型

![](images/langchain/image3.png)

![](images/langchain/image4.png)

## 1.4嵌入模型

![](images/langchain/image5.png)

## 1.5调用模型

### 1.5.1硬编码模式(不推荐)

![](images/langchain/image6.png)

### 1.5.2环境变量方式(不推荐)

![](images/langchain/image7.png)

**步骤**

![](images/langchain/image8.png)

![](images/langchain/image9.png)

![](images/langchain/image10.png)

### 1.5.3使用配置文件.env（推荐）

![](images/langchain/image11.png)

导入

![](images/langchain/image12.png)

注意

![](images/langchain/image13.png)

### 1.5.3其他参数

![](images/langchain/image14.png)

![](images/langchain/image15.png)

## 1.6对话模型中的消息类型

除了可以传递字符串以外还可以传递消息列表

![](images/langchain/image16.png)

示例

![](images/langchain/image17.png)

## 1.7阻塞和流式

![](images/langchain/image18.png)

![](images/langchain/image19.png)

流式调用方式

![](images/langchain/image20.png)

# 二、提示词模版

## 1.1提示词介绍

![](images/langchain/image21.png)

## 1.2提示词分类

![](images/langchain/image22.png)

## 1.3获取提示词模版实例的方式

### 1.3.1提示词模板之PromptTemplate

#### 1.3.1.1构造方法

![](images/langchain/image23.png)

#### 1.3.1.2from_template()方法（推荐）

![](images/langchain/image24.png)

注意

![](images/langchain/image25.png)

#### 1.3.1.3两种特殊结构的使用(部分提示词模版的使用)（重点）

#### 1.3.1.4给变量赋值的两种方式：

### 1.3.2提示词模板ChatPromptTemplate 1.3.2.1实例化的方式一使用构造方法

![](images/langchain/image26.png)

![](images/langchain/image27.png)

#### 1.3.2.2实例化的方式二from_messages ()）

![](images/langchain/image28.png)

#### 1.3.2.3调用提示词模板的几种方法

![](images/langchain/image29.png)

invoke.to_messaage()->format_message()

invoke.to_string()->format()

#### 1.3.2.4结合 LLM

![](images/langchain/image30.png)

#### 1.3.2.5插入消息

当模版中的消息类型和个数不确定时使用

![](images/langchain/image31.png)

列表：MessagePlaceholder

### 1.3.3少量提示词

![](images/langchain/image32.png)

![](images/langchain/image33.png)

![](images/langchain/image34.png)

### 1.3.4示例选择器

![](images/langchain/image35.png)

# 三、输出解析器

## 3.1分类

![](images/langchain/image36.png)

![](images/langchain/image37.png)

## 3.2解析器分类详解

### 3.2.1字符串解析器 StrOutputParser

![](images/langchain/image38.png)

### 3.2.2JSON 解析器 JsonOutputParser

![](images/langchain/image39.png)

### 3.2.3XML 解析器 XMLOutputParser

![](images/langchain/image40.png)

# 四、传统chain

## 4.1概念

![](images/langchain/image41.png)

管道符形式

![](images/langchain/image42.png)

## 4.2顺序链

### 4.2.1单个

![](images/langchain/image43.png)

### 4.2.2多个

![](images/langchain/image44.png)

### 4.2.3应用场景

![](images/langchain/image45.png)

![](images/langchain/image46.png)

### 4.2.4基于 LCEL 构建的 Chains 的类型

![](images/langchain/image47.png)

# 五、大模型上下文记忆memory

## 5.1聊天模块设计思路

![](images/langchain/image48.png)

## 5.2对话存储API

![](images/langchain/image49.png)

![](images/langchain/image50.png)

区别

![](images/langchain/image51.png)

### 5.2.1记忆存储

![](images/langchain/image52.png)

### 5.2.2对接大模型

![](images/langchain/image53.png)

### 5.2.3封装

![](images/langchain/image54.png)

![](images/langchain/image55.png)

默认提示词模版

![](images/langchain/image56.png)

最近k条

![](images/langchain/image57.png)

按token限制来存储（最近）（不推荐）

![](images/langchain/image58.png)

智能压缩对话历史

![](images/langchain/image59.png)

混合记忆

![](images/langchain/image60.png)

# 六、tools

## 6.1要素

![](images/langchain/image61.png)

## 6.2常用属性

![](images/langchain/image62.png)

## 6.3使用@tool装饰器定义工具

方式一

![](images/langchain/image63.png)

方式二

![](images/langchain/image64.png)

![](images/langchain/image65.png)

## 6.4大模型分析工具的调用

### 6.4.1自定义工具

步骤

![](images/langchain/image66.png)

![](images/langchain/image67.png)

如果没有定义方法那么如2

![](images/langchain/image68.png)

注意

![](images/langchain/image69.png)

# 七、Agents的使用

## 7.1介绍

![](images/langchain/image70.png)

## 7.2Agent入门使用

![](images/langchain/image71.png)

## 7.3Agent类型

![](images/langchain/image72.png)

### 7.3.1函数调用

![](images/langchain/image73.png)

### 7.3.2ReAct

![](images/langchain/image74.png)

## 7.4AgentExecutor创建方式

### 7.4.1传统方式

![](images/langchain/image75.png)

![](images/langchain/image76.png)

对比

![](images/langchain/image77.png)

### 7.4.2通用方式

create_tool_calling_agent()

![](images/langchain/image78.png)

对比

![](images/langchain/image79.png)

## 7.5嵌入记忆

### 7.5.1传统记忆

![](images/langchain/image80.png)

### 7.5.2通用模式

![](images/langchain/image81.png)

## 7.6总结

自定义记忆模版可能会报错

![](images/langchain/image82.png)

# 八、Retrieval

## 8.1流程

### 8.1.1环节1：Source（数据源）

![](images/langchain/image83.png)

### 8.1.2环节2：Load（加载）

![](images/langchain/image84.png)

### 8.1.3环节3：Transform（转换）

![](images/langchain/image85.png)

### 8.1.4环节3.1：文档拆分器

![](images/langchain/image86.png)

### 8.1.5环节4：Embed（嵌入）

![](images/langchain/image87.png)

![](images/langchain/image88.png)

### 8.1.6环节5：Store（存储）

向量数据库

![](images/langchain/image89.png)

### 8.1.7环节6：Retrieve（检索）

![](images/langchain/image90.png)

## 8.2文档加载器

![](images/langchain/image91.png)

示例（其余差不多）

![](images/langchain/image92.png)

加载JSON文档（最常用）

![](images/langchain/image93.png)

![](images/langchain/image94.png)

![](images/langchain/image95.png)

## 8.3文档拆分器

![](images/langchain/image96.png)

### 8.3.1拆分策略

![](images/langchain/image97.png)

### 8.3.2常用方法

![](images/langchain/image98.png)

![](images/langchain/image99.png)

![](images/langchain/image100.png)

最常用

![](images/langchain/image101.png)

![](images/langchain/image102.png)

![](images/langchain/image103.png)

![](images/langchain/image104.png)

![](images/langchain/image105.png)

## 8.4文档嵌入模型

转化为向量

## 8.5向量存储

![](images/langchain/image106.png)

![](images/langchain/image107.png)

![](images/langchain/image108.png)

![](images/langchain/image109.png)

![](images/langchain/image110.png)

存在映射关系

### 8.5.1向量数据库检索功能

![](images/langchain/image111.png)

![](images/langchain/image112.png)

![](images/langchain/image113.png)

![](images/langchain/image114.png)

![](images/langchain/image115.png)

![](images/langchain/image116.png)

## 8.6检索器

![](images/langchain/image117.png)

### 8.6.1步骤

![](images/langchain/image118.png)

### 8.6.2不同检索策略

![](images/langchain/image119.png)

![](images/langchain/image120.png)

![](images/langchain/image121.png)

# 九、总结

![](images/langchain/image122.png)

![](images/langchain/image123.png)