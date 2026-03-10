---
title: Python基础语法
date: 2026-03-10
tags:
  - Python
  - 基础语法
  - 编程
categories:
  - Python
---

# Python基础语法

# 1. 基本语法

## 1.1 变量与赋值

变量是存储数据的容器，无需声明类型（动态类型），赋值使用 =

示例：

```python
x = 5  # 整数
name = "Alice"  # 字符串
pi = 3.14  # 浮点数
is_true = True  # 布尔值
```

变量名规则：

由字母、数字、下划线组成，不能以数字开头

区分大小写

避免使用Python关键字（if、for、while等）

## 1.2 数据类型

Python核心内置数据类型：

| 类型 | 描述 | 示例 |
| --- | --- | --- |
| int | 整数 | 42, -7 |
| float | 浮点数 | 3.14, 2.0e3 |
| str | 字符串 | "hello", 'world' |
| bool | 布尔值 | True, False |
| NoneType | 空值 | None |
| complex | 复数 | 1 + 2j |

类型转换：int()、float()、str()、bool() 等

示例：

```python
str(123)  # → "123"
int("45")  # → 45
```

## 1.3 注释与缩进

单行注释：

```python
# 这是一行注释
```

多行注释：使用三引号

```python
""" 多行注释内容 """
# 或
''' 多行注释内容 '''
```

缩进规则：

使用 4 个空格（推荐）或 Tab 表示代码块

同一代码块必须保持一致的缩进量

示例：

```python
if x > 0:
    print("Positive")
    # 缩进表示属于if的代码块
```

## 1.4 输入与输出

输出：print() 函数

```python
print("Hello", x, sep="")  # → 输出 "Hello5"
```

输入：input() 函数（返回字符串类型）

```python
age = int(input("Enter age: "))
```

# 2. 运算符

## 2.1 算术运算符

用于数值计算：

| 运算符 | 描述 | 示例 | 结果 |
| --- | --- | --- | --- |
| + | 加 | 5 + 3 | 8 |
| - | 减 | 5 - 3 | 2 |
| * | 乘 | 5 * 3 | 15 |
| / | 除 | 5 / 2 | 2.5 |
| // | 地板除 | 5 // 2 | 2 |
| % | 取模 | 5 % 2 | 1 |
| ** | 幂 | 2 ** 3 | 8 |

## 2.2 比较运算符

返回布尔值（True/False）：

| 运算符 | 描述 | 示例 | 结果 |
| --- | --- | --- | --- |
| == | 等于 | 5 == 5 | True |
| != | 不等于 | 5 != 3 | True |
| > | 大于 | 5 > 3 | True |
| < | 小于 | 5 < 3 | False |
| >= | 大于等于 | 5 >= 5 | True |
| <= | 小于等于 | 5 <= 3 | False |

## 2.3 逻辑运算符

用于布尔逻辑运算：

| 运算符 | 描述 | 示例 | 结果 |
| --- | --- | --- | --- |
| and | 与 | True and False | False |
| or | 或 | True or False | True |
| not | 非 | not True | False |

## 2.4 赋值运算符

简化赋值操作：

| 运算符 | 示例 | 等价于 |
| --- | --- | --- |
| += | x += 3 | x = x + 3 |
| -= | x -= 3 | x = x - 3 |
| *= | x *= 3 | x = x * 3 |
| /= | x /= 3 | x = x / 3 |

## 2.5 位运算符

对二进制位进行操作：

| 运算符 | 描述 | 示例 | 结果 |
| --- | --- | --- | --- |
| & | 位与 | 5 & 3 | 1 |
| ` | ` | 位或 | 5 | 3 |
| ^ | 位异或 | 5 ^ 3 | 6 |
| ~ | 位取反 | ~5 | -6 |
| << | 左移 | 5 << 1 | 10 |
| >> | 右移 | 5 >> 1 | 2 |

## 2.6 成员运算符与身份运算符

### 2.6.1成员运算符

检查元素是否存在于序列中：

in：存在返回 True

not in：不存在返回 True

示例："a" in "apple" → True

### 2.6.2身份运算符

检查两个对象是否为同一个（内存地址相同）：

is：是同一对象返回 True

is not：不是同一对象返回 True

示例：x is y（对比内存地址）

# 3. 控制结构

## 3.1 条件语句 (if/elif/else)

根据条件执行不同代码块：

```python
x = 5
if x > 0:
    print("Positive")
elif x < 0:
    print("Negative")
else:
    print("Zero")
```

## 3.2 循环语句 (for 与 while)

### 3.2.1for 循环

遍历序列（列表、元组、字符串、range等）：

```python
# 遍历 0 到 4
for i in range(5):
    print(i)
```

### 3.2.2while 循环

条件为真时持续执行：

```python
count = 0
while count < 5:
    print(count)
    count += 1  # 避免无限循环
```

## 3.3 循环控制 (break, continue, pass)

break：立即跳出当前循环

continue：跳过当前迭代，继续下一次循环

pass：空语句，仅作为占位符

示例：

```python
for i in range(10):
    if i == 5:
        break  # 当i=5时停止循环
    print(i)  # 输出 0-4
```

# 4. 函数

## 4.1 函数定义与调用

使用 def 关键字定义函数：

```python
# 定义函数
def greet(name):
    print("Hello", name)

# 调用函数
greet("Alice")
```

## 4.2 参数类型

位置参数：按参数定义顺序传递

关键字参数：按参数名传递（`greet(name="Bob")`）

默认参数：定义时指定默认值（`def greet(name="World")`）

可变参数：

- `*args`：接收任意数量位置参数（打包为元组）
- `**kwargs`：接收任意数量关键字参数（打包为字典）

示例：

```python
def sum_numbers(*args):
    return sum(args)

sum_numbers(1, 2, 3)  # 返回 6
```

## 4.3 返回值与作用域

返回值：使用 return 语句返回结果，无return则返回None

作用域：

局部变量：仅函数内部可访问

全局变量：函数外部定义，函数内使用需加 global 声明

## 4.4 匿名函数 (lambda)

简短的一次性函数，语法：`lambda 参数: 表达式`

```python
add = lambda x, y: x + y
print(add(2, 3))  # 输出 5
```

# 5. 常用容器

## 5.1 列表 (List)

### 5.1.1 示例

```python
# 基础创建
my_list = [1, 2, "a", True]
# 支持不同数据类型混合存储
empty_list = []
# 创建空列表
```

### 5.1.2 特点

可变序列：元素可修改、添加、删除（区别于不可变的元组）。有序存储：按插入顺序排列，支持索引访问。

异构性：可存储整数、字符串、布尔值等不同类型元素。

### 5.1.3 核心操作方法（常用）

| 操作类型 | 方法/语法 | 说明 | 示例 |
| --- | --- | --- | --- |
| 访问 | 列表[索引] | 通过索引访问元素，索引从0开始，-1表示最后一个元素 | my_list[0] → 1

、

my_list[-1] → True |
| 添加 | append(元素) | 在列表末尾添加单个元素（最常用的添加方式） | my_list.append(3) → [1,2,"a",True,3] |
| 添加 | insert(索引, 元素) | 在指定位置插入元素（需指定索引，场景相对少但重要） | my_list.insert(1, 10) → [1,10,2,"a",True] |
| 删除 | del 列表[索引] | 根据索引删除元素（直接删除，无返回值） | del my_list[1] → [1,"a",True] |
| 删除 | remove(元素) | 删除第一个匹配的指定元素（按值删除） | my_list.remove(2) → [1,"a",True] |
| 切片 | 列表[起始:结束] | 截取部分元素，返回新列表（左闭右开） | my_list[1:3] → [2, "a"] |
| 长度 | len(列表) | 获取列表元素总个数（所有容器通用） | len(my_list) → 4 |
| 排序 | sort() | 原地排序（修改原列表），默认升序 | [3,1,2].sort() → [1,2,3] |
| 排序 | sorted(列表) | 排序后返回新列表（原列表不变） | sorted([3,1,2]) → [1,2,3] |
| 推导式 | [表达式 for 变量 in 可迭代对象] | 简洁创建列表的高频写法 | [x**2 for x in range(5)] → [0,1,4,9,16] |

## 5.2 元组 (Tuple)

### 5.2.1 示例

```python
# 基础创建
my_tuple = (1, 2, "a")
# 多元素元组
empty_tuple = ()
# 空元组（注意无括号不是元组）
single_tuple = (1,)
# 单元素元组（必须加逗号，否则只是普通数值）
# 省略括号的简写（仅多元素场景）
simple_tuple = 3, 4, "b"
# 等价于 (3, 4, "b")
```

### 5.2.2 特点

不可变序列：元素一旦创建无法修改、添加、删除（核心特性，区别于列表）。有序存储：按插入顺序排列，支持索引/切片访问（同列表）。

轻量高效：内存占用更少，访问速度比列表更快。

数据安全：不可变特性避免数据被意外篡改，适合存储常量/配置数据。

### 5.2.3 核心操作方法（常用）

| 操作类型 | 方法/语法 | 说明 | 示例 |
| --- | --- | --- | --- |
| 访问 | 元组[索引] | 同列表，索引从0开始，支持负数索引 | my_tuple[0] → 1

、

my_tuple[-1] → "a" |
| 切片 | 元组[起始:结束] | 同列表，截取部分元素返回新元组（左闭右开） | my_tuple[1:3] → (2, "a") |
| 长度 | len(元组) | 获取元组元素总个数（所有容器通用） | len(my_tuple) → 3 |
| 解包 | 变量1, 变量2... = 元组 | 将元组元素逐一赋值给对应变量（高频使用场景） | a, b, c = my_tuple → a=1, b=2, c="a" |

## 5.3 字典 (Dictionary)

### 5.3.1 示例(键值对形式键：值)

```python
# 基础创建
my_dict = {
    "name": "Alice",
    "age": 30
}
# 键值对形式
empty_dict = {}  # 空字典
# 字典推导式（快速创建）
simple_dict = {k: v*2 for k, v in zip(["a", "b"], [1, 2])}
# {"a": 2, "b": 4}
```

### 5.3.2 特点

键值对结构：通过「键」查找「值」，而非索引，查询效率极高。

键唯一且不可变：键不能重复，且必须是不可变类型（字符串/数字/元组），值可任意类型。无序（Python3.7+有序）：3.7及以上版本按插入顺序存储，低版本无序。

可变容器：可随时添加、修改、删除键值对。

### 5.3.3 核心操作方法（常用）

| 操作类型 | 方法/语法 | 说明 | 示例 |
| --- | --- | --- | --- |
| 访问值 | 字典[键] | 通过键访问值（键不存在会报错） | my_dict["name"] → "Alice" |
| 访问值（安全） | 字典.get(键) | 键不存在时返回None（避免报错，最常用的安全访问方式） | my_dict.get("city") → None |
| 添加/修改 | 字典[新键] = 值 | 键存在则修改值，不存在则新增键值对 | my_dict["city"] = "NY" |
| 删除 | del 字典[键] | 根据键删除键值对（键不存在会报错） | del my_dict["age"] |
| 查看所有键 | 字典.keys() | 返回所有键的可迭代对象（常用作遍历） | my_dict.keys() → dict_keys(['name', 'age']) |
| 查看所有值 | 字典.values() | 返回所有值的可迭代对象 | my_dict.values() →
dict_values(['Alice', 30]) |
| 检查键存在 | 键 in 字典 | 判断键是否存在（高频使用，避免访问报错） | "name" in my_dict → True |

## 5.4 集合 (Set)

### 5.4.1 示例

```python
# 基础创建
my_set = {1, 2, 3, 2}
# 自动去重 → {1, 2, 3}
empty_set = set()
# 空集合（注意{}是空字典，不是空集合）
# 快速去重（最常用场景）
duplicate_list = [1, 2, 2, 3]
unique_set = set(duplicate_list)
# {1, 2, 3}
```

### 5.4.2 特点

无序无重复：元素唯一（自动去重），无索引（不能通过下标访问）。

可变容器：可添加/删除元素，但元素必须是不可变类型（字符串/数字/元组）。高效运算：支持并集、交集等集合运算，成员检查速度远快于列表。

### 5.4.3 核心操作方法（常用）

| 操作类型 | 方法/语法 | 说明 | 示例 |
| --- | --- | --- | --- |
| 添加 | 集合.add(元素) | 向集合中添加单个元素（元素已存在则无操作） | my_set.add(4) → {1,2,3,4} |
| 删除 | 集合.remove(元素) | 删除指定元素（元素不存在会报错） | my_set.remove(2) → {1,3} |
| 删除（安全） | 集合.discard(元素) | 删除指定元素（元素不存在也不报错，推荐使用） | my_set.discard(5)（无报错） |
| 并集 | `集合1 | 集合2` | 合并两个集合，返回包含所有唯一元素的新集合 |
| 交集 | 集合1 & 集合2 | 返回两个集合的共同元素 | {1,2} & {2,3} → {2} |
| 成员检查 | 元素 in 集合 | 判断元素是否在集合中（高频场景，比列表快） | 2 in my_set → True |

# 6. 异常处理

## 6.1 try/except/finally

捕获并处理运行时错误，保证程序不崩溃：

```python
try:
    x = 1/0  # 可能触发异常的代码
except ZeroDivisionError:
    print("Division by zero!")
    # 捕获指定异常
except Exception as e:
    print(f"Error: {e}")
    # 捕获所有异常
finally:
    print("Cleanup")
    # 无论是否异常都会执行（用于资源释放）
```

## 6.2 自定义异常

继承 Exception 类创建自定义异常：

```python
class MyError(Exception):
    """自定义异常类"""
    pass

# 抛出异常
raise MyError("Something went wrong!")
```

# 7. 模块与包

## 7.1 导入模块

基本导入：

```python
import math
math.sqrt(4)
```

导入指定成员：

```python
from math import sqrt
sqrt(4)
```

导入并重命名：

```python
import math as m
m.sqrt(4)
```

导入所有成员（不推荐，易命名冲突）：

```python
from math import *
```

## 7.2 标准库示例

- **os**：文件系统操作（路径、文件夹创建/删除等）
- **datetime**：日期时间处理
    
    ```python
    datetime.datetime.now()
    ```
    
- **random**：生成随机数
    
    ```python
    random.randint(1, 10)
    ```
    
- **sys**：系统相关操作（命令行参数、退出程序等）

## 7.3 包

包是包含 `__init__.py` 文件的目录，用于组织多个模块

包是包含 **init**.py 文件的目录，用于组织多个模块

```python
from package import module
```

# 8. 文件操作

## 8.1 读写文件

基本文件操作流程：打开 → 操作 → 关闭

```python
# 读文件
f = open("file.txt", "r", encoding="utf-8")  # 以只读模式打开
content = f.read()  # 读取全部内容
f.close()  # 必须关闭文件

# 写文件（覆盖原有内容）
f = open("file.txt", "w", encoding="utf-8")
f.write("Hello, Python!")
f.close()

# 追加内容
f = open("file.txt", "a", encoding="utf-8")
f.write("\nNew line")
f.close()
```

## 8.2 with 语句

自动管理文件资源，无需手动关闭（推荐用法）：

```python
# 读文件
with open("file.txt", "r", encoding="utf-8") as f:
    content = f.read()
    print(content)

# 写文件
with open("file.txt", "w", encoding="utf-8") as f:
    f.write("Hello with statement!")
```

# 9. 面向对象编程：类与对象

## 9.1 类的基本概念与定义

### 核心概念

类：相同事物的集合，是抽象的模板。

对象：类的具体实例，是模板的具体实现。

### 创建类

使用 class 关键字定义类，类中可以包含属性（变量）和方法（函数）。

```python
class 类名():
    '''类的说明文档'''
    def __init__(self, 参数1, 参数2):
        # 初始化方法，创建对象时自动执行
        self.属性1 = 参数1
        self.属性2 = 参数2
    
    def 方法名1(self, 参数3, 参数4):
        # 实例方法，第一个参数必须是self
        代码块
    
    def 方法名2(self, 参数5, 参数6):
        代码块
```

### 创建对象

```python
# 实例化对象
对象名 = 类名(实参1, 实参2)
# 使用对象的方法
对象名.方法名(参数)
```

### 示例代码

```python
import time

class Microwave():
    '''微波炉类的文档说明'''
    def __init__(self, name):
        self.name = name
        self.time = time.strftime("%Y-%m-%d %H:%M:%S", time.localtime())
        self.bread(10)
    
    def print_info(self):
        print('微波炉的名字是：', self.name, '\n', '购买时间是：', self.time)
    
    def bread(self, temp=3):
        self.temp = temp
        print("开始烤面包，时长为：", self.temp, '分钟')

# 类的使用
a = Microwave('zhangsan')
print(a.name, a.time)
print(a.temp)
```

## 9.2 类的属性

### 类属性

定义：在类中直接定义的变量，属于整个类，所有实例共享。

访问：类名.属性名或对象名.属性名

修改：只能通过类名.属性名 = 新值修改，实例无法修改。

### 实例属性

定义：在 **init**() 方法中定义的属性，属于每个实例。

访问/修改：只能通过对象名.属性名进行，类无法访问。

### 示例代码

```python
import time

class Microwave():
    '''微波炉类的文档说明'''
    def __init__(self, name):
        self.name = name
        self.time = time.strftime("%Y-%m-%d %H:%M:%S", time.localtime())
    
    def print_info(self):
        print('微波炉的名字：', self.name, '\n', '购买时间：', self.time)
    
    def bread(self, temp=3):
        self.temp = temp
        print("开始烤面包，时长：", self.temp, '分钟')

a = Microwave('zhangsan')
a.bread()
print(a.temp)  # 输出实例属性temp
```

### 属性的修改

```python
a = Microwave('zhangsan')
a.name = 'lisi'  # 修改实例属性
a.time = '2022年6月7日'
print(a.name, a.time)  # 输出 lisi 2022年6月7日
```

### 获取类的文档说明

```python
a = Microwave('zhangsan')
print(a.__doc__)  # 输出类的说明文档
```

## 9.3 类的方法

### 实例方法

定义：以 self 为第一个参数的方法，self 代表调用该方法的对象。

调用：通过实例调用时，self 会自动传入；通过类调用时，需手动传入 self。

### 类方法

定义：以 cls 为第一个参数的方法，cls 代表当前类。

调用：通过类或实例调用均可，cls 会自动传入。

```python
class Microwave():
    @classmethod
    def 类方法名(cls, 参数):
        代码块
```

### 特殊方法

以 __ 开头和结尾，在特定时刻自动调用。

例如：__init__() 在创建对象时执行，用于初始化属性。

## 9.4 类的继承

### 核心作用

代码复用：子类自动继承父类的属性和方法。

扩展功能：子类可以新增属性/方法，或重写父类方法。

### 继承语法

```python
class 子类名(父类名):
    def __init__(self, 子参数, 父参数):
        super().__init__(父参数)  # 调用父类的初始化方法
        self.子属性 = 子参数
    
    def 新增方法(self):
        代码块
```

### 示例代码

```python
import time

class Microwave():
    '''父类：微波炉类'''
    def __init__(self, name):
        self.name = name
        self.time = time.strftime("%Y-%m-%d %H:%M:%S", time.localtime())
    
    def print_info(self):
        print('微波炉的名字是：', self.name, '\n', '购买时间是：', self.time)
    
    def bread(self, temp=3):
        self.temp = temp
        print("开始烤面包，时长为：", self.temp, '分钟')

class New_Microwave(Microwave):
    '''子类：带灯光的微波炉'''
    def __init__(self, name, light):
        super().__init__(name)  # 继承父类属性
        self.light = light  # 新增子类属性
    
    def set_light(self, add_light):
        self.light += add_light
        print("当前灯光强度为：", self.light)
    
    def print_info(self):
        # 重写父类方法
        print('微波炉的名字是：', self.name, '\n', '购买时间是：', self.time, '\n', '当前灯光强度：', self.light)

# 使用子类
a = New_Microwave('zhangsan', 100)
a.set_light(50)  # 调用子类新增方法
a.print_info()  # 调用重写后的方法
```

## 9.5 导入其他文件中的类

### 直接导入模块

```python
import 模块名
obj = 模块名.类名()
```

### 导入指定类

```python
from 模块名 import 类名
obj = 类名()
```

### 导入全部类

```python
from 模块名 import *
```

### 设置别名

```python
from 模块名 import 类名 as 别名
obj = 别名()
```

## 9.6 在类中使用另一个类的方法

```python
class ClassB:
    def method_b(self):
        print("ClassB 的方法被调用")

class ClassA:
    def method_a(self):
        b_instance = ClassB()  # 实例化另一个类
        b_instance.method_b()  # 调用另一个类的方法

a = ClassA()
a.method_a()  # 输出：ClassB 的方法被调用
```