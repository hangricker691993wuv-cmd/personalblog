---
title: Java基础
date: 2026-03-10 00:00:00
categories:
  - Java
tags:
  - Java
  - 基础
  - 集合
  - 多线程
  - IO流
---

# Java基础

# 一、集合相关

## 1.1比较器

![](/images/Java基础/image1.png)

![](/images/Java基础/image2.png)

## 1.2Map基本API

![](/images/Java基础/image3.png)

![](/images/Java基础/image4.png)

## 1.3HashMap

![](/images/Java基础/image5.png)

![](/images/Java基础/image6.png)

## 1.4LinkedHashMap

![](/images/Java基础/image7.png)

## 1.5TreeMap

![](/images/Java基础/image8.png)

![](/images/Java基础/image9.png)

## 1.5可变参数

一个方法中只能写一个可变参数

![](/images/Java基础/image10.png)

![](/images/Java基础/image11.png)

## 1.6不可变集合

![](/images/Java基础/image12.png)

![](/images/Java基础/image13.png)

## 1.7stream流使用

![](/images/Java基础/image14.png)

### 1.7.1注意

![](/images/Java基础/image15.png)

### 1.7.2中间方法

![](/images/Java基础/image16.png)

map转换类型（以String->Integer）为例

![](/images/Java基础/image17.png)

![](/images/Java基础/image18.png)

### 1.7.3收集流中的数据放到数组中

![](/images/Java基础/image19.png)

### 1.7.4收集流中的数据放到集合中

![](/images/Java基础/image20.png)

![](/images/Java基础/image21.png)

![](/images/Java基础/image22.png)

![](/images/Java基础/image23.png)

![](/images/Java基础/image24.png)

![](/images/Java基础/image25.png)

lambda表达式版

![](/images/Java基础/image26.png)

## 1.8方法引用

![](/images/Java基础/image27.png)

![](/images/Java基础/image28.png)

### 1.8.1引用静态方法

![](/images/Java基础/image29.png)

![](/images/Java基础/image30.png)

### 1.8.2引用成员方法

![](/images/Java基础/image31.png)

![](/images/Java基础/image32.png)

### 1.8.3引用构造方法

![](/images/Java基础/image33.png)

### 1.8.4类名引用成员方法

![](/images/Java基础/image34.png)

独有

![](/images/Java基础/image35.png)

### 1.8.5引用数组的构造方法

![](/images/Java基础/image36.png)

![](/images/Java基础/image37.png)

![](/images/Java基础/image38.png)

总结

![](/images/Java基础/image39.png)

# 二、异常

![](/images/Java基础/image40.png)

## 2.1try-catch

![](/images/Java基础/image41.png)

![](/images/Java基础/image42.png)

![](/images/Java基础/image43.png)

![](/images/Java基础/image44.png)

## 2.2抛出异常

![](/images/Java基础/image45.png)

![](/images/Java基础/image46.png)

![](/images/Java基础/image47.png)

![](/images/Java基础/image48.png)

# 三、文件方法

## 3.1路径拼接

![](/images/Java基础/image49.png)

## 3.2获取文件属性常用方法

![](/images/Java基础/image50.png)

![](/images/Java基础/image51.png)

![](/images/Java基础/image52.png)

![](/images/Java基础/image53.png)

![](/images/Java基础/image54.png)

## 3.3创建文件及文件夹方法

![](/images/Java基础/image55.png)

![](/images/Java基础/image56.png)

## 3.4删除文件

![](/images/Java基础/image57.png)

## 3.5遍历文件

![](/images/Java基础/image58.png)

![](/images/Java基础/image59.png)

# 四、IO流

## 4.1分类及作用

![](/images/Java基础/image60.png)

![](/images/Java基础/image61.png)

## 4.2字节流

### 4.2.1写入

write方法会覆盖原有的内容

![](/images/Java基础/image62.png)

![](/images/Java基础/image63.png)

### 4.2.2批量写入

![](/images/Java基础/image64.png)

### 4.2.3换行和续写

![](/images/Java基础/image65.png)

![](/images/Java基础/image66.png)

![](/images/Java基础/image67.png)

### 4.2.4文件读取

![](/images/Java基础/image68.png)

单个读取

![](/images/Java基础/image69.png)

**一次读取多个字节**

![](/images/Java基础/image70.png)

![](/images/Java基础/image71.png)

防止读取字节数不够采购从0到当前位置

![](/images/Java基础/image72.png)

### 4.2.5文件拷贝

![](/images/Java基础/image73.png)

## 4.3异常处理（了解）

try-catch

![](/images/Java基础/image74.png)

## 4.4字符流

### 4.4.1读取数据

![](/images/Java基础/image75.png)

### 4.4.2细节

![](/images/Java基础/image76.png)

### 4.4.3数据读取

![](/images/Java基础/image77.png)

### 4.4.4原理

![](/images/Java基础/image78.png)

### 4.4.5更改文件内容

第一种方式：集合+增强for

![](/images/Java基础/image79.png)

![](/images/Java基础/image80.png)

第二种方式：stream流+方法引用

![](/images/Java基础/image81.png)

## 4.5缓冲流

### 4.5.1字节缓冲流

![](/images/Java基础/image82.png)

### 4.5.2字符缓冲流

![](/images/Java基础/image83.png)

### 4.5.3示例

![](/images/Java基础/image84.png)

### 4.5.4总结

![](/images/Java基础/image85.png)

# 五、序列流

## 5.1基本方法

![](/images/Java基础/image86.png)

## 5.2注意：可以固定版本号

![](/images/Java基础/image87.png)

![](/images/Java基础/image88.png)

# 六、字节打印流

## 6.1构造方法

![](/images/Java基础/image89.png)

## 6.2成员方法

![](/images/Java基础/image90.png)

## 6.3总结

![](/images/Java基础/image91.png)

# 七、多线程

## 7.1并发和并行

![](/images/Java基础/image92.png)

## 7.2多线程实现方式

### 7.2.1继承Thread类

![](/images/Java基础/image93.png)

### 7.2.2实现Runnable接口

![](/images/Java基础/image94.png)

![](/images/Java基础/image95.png)

### 7.2.3实现Callable接口

![](/images/Java基础/image96.png)

![](/images/Java基础/image97.png)

## 7.3三种方式对比

![](/images/Java基础/image98.png)

## 7.4常用方法

![](/images/Java基础/image99.png)

细节

![](/images/Java基础/image100.png)

## 7.5守护线程

![](/images/Java基础/image101.png)

## 7.6线程生命周期

![](/images/Java基础/image102.png)

## 7.7解决线程安全问题

### 7.7.1上锁（同步代码块-synchronized）

![](/images/Java基础/image103.png)

![](/images/Java基础/image104.png)

细节：

1.不能将while循环写在同步代码块里面

2.保证锁对象是唯一的，直接使用本类字节码文件

![](/images/Java基础/image105.png)

### 7.7.2同步方法

![](/images/Java基础/image106.png)

![](/images/Java基础/image107.png)

![](/images/Java基础/image108.png)

![](/images/Java基础/image109.png)

抽出同步方法

![](/images/Java基础/image110.png)

### 7.7.3上锁（lock锁）

![](/images/Java基础/image111.png)

![](/images/Java基础/image112.png)

注意：不让让两个锁嵌套起来，否则会发生死锁

### 7.7.4synchronized和lock区别

![](/images/Java基础/image113.png)

![](/images/Java基础/image114.png)

![](/images/Java基础/image115.png)

![](/images/Java基础/image116.png)

![](/images/Java基础/image117.png)

![](/images/Java基础/image118.png)

![](/images/Java基础/image119.png)

## 7.8生产者和消费者

### 7.8.1消费者等待

![](/images/Java基础/image120.png)

### 7.8.2生产者等待

![](/images/Java基础/image121.png)

### 7.8.3常用方法

![](/images/Java基础/image122.png)

## 7.9阻塞队列

### 7.9.1定义

![](/images/Java基础/image123.png)

### 7.9.2继承结构

![](/images/Java基础/image124.png)

### 7.9.3举例阻塞队列

![](/images/Java基础/image125.png)

## 7.10线程生命状态

![](/images/Java基础/image126.png)

## 7.11线程池

### 7.11.1原理

![](/images/Java基础/image127.png)

### 7.11.2创建方法

基础方式

![](/images/Java基础/image128.png)

自定义线方式创建线程池

![](/images/Java基础/image129.png)

### 7.11.3总结

![](/images/Java基础/image130.png)

# 八、网络编程

## 8.1网络编程三要素

![](/images/Java基础/image131.png)

## 8.2UDP协议

### 8.2.1UDP协议定义

![](/images/Java基础/image132.png)

### 8.2.2UDP通信发送和接收

![](/images/Java基础/image133.png)

![](/images/Java基础/image134.png)

代码示例

![](/images/Java基础/image135.png)

## 8.3TCP协议

### 8.3.1TCP协议定义

![](/images/Java基础/image136.png)

### 8.3.2TCP通信程序

![](/images/Java基础/image137.png)

### 8.3.3TCP发送

![](/images/Java基础/image138.png)

### 8.3.4TCP接收

![](/images/Java基础/image139.png)

### 8.3.5TCP三次握手和四次挥手

![](/images/Java基础/image140.png)

![](/images/Java基础/image141.png)

![](/images/Java基础/image142.png)

# 九、反射

## 9.1定义

![](/images/Java基础/image143.png)

## 9.2创建三种方式

### 9.2.1获取class对象三种方式

![](/images/Java基础/image144.png)

![](/images/Java基础/image145.png)

### 9.2.2获取构造方法

![](/images/Java基础/image146.png)

### 9.2.3获取属性

![](/images/Java基础/image147.png)

### 9.2.4获取成员方法

![](/images/Java基础/image148.png)

## 9.3总结

![](/images/Java基础/image149.png)

# 十、动态代理

## 10.1作用

![](/images/Java基础/image150.png)

## 10.2创建代理对象

![](/images/Java基础/image151.png)

## 10.3代码实现例子

![](/images/Java基础/image152.png)

![](/images/Java基础/image153.png)

## 10.4 动态代理场景

![](/images/Java基础/image154.png)

![](/images/Java基础/image155.png)

![](/images/Java基础/image156.png)

![](/images/Java基础/image157.png)

## 10.5 总结

![](/images/Java基础/image158.png)