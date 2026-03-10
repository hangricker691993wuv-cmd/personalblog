---
title: MySQL 完整知识笔记
date: 2024-01-01
tags:
  - MySQL
  - 数据库
  - SQL
  - 性能优化
categories:
  - 数据库
---

# MySQL 完整知识笔记

<aside>
🐬

**MySQL 完整知识笔记**：涵盖基础操作、进阶查询、约束、事务、索引、锁、视图、存储过程与性能优化。所有代码均附有注释，示例放在折叠标题中方便查阅。

</aside>

---

## 一、基础篇

### 1.1 连接与服务管理

```sql
-- 启动/停止 MySQL 服务（Windows CMD，需管理员权限）
net start mysql
net stop mysql

-- 登录 MySQL（-u 用户名 -p 密码）
mysql -u root -p

-- 退出 MySQL
exit;
-- 或
quit;

-- 查看 MySQL 版本
SELECT VERSION();

-- 查看当前用户
SELECT USER();

-- 查看当前使用的数据库
SELECT DATABASE();

-- 设置字符集（避免中文乱码）
SET NAMES utf8mb4;
```

### 1.2 数据库操作（DDL）

```sql
-- 查看所有数据库
SHOW DATABASES;

-- 创建数据库（推荐指定字符集）
CREATE DATABASE IF NOT EXISTS db_name
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

-- 使用数据库
USE db_name;

-- 删除数据库
DROP DATABASE IF EXISTS db_name;

-- 查看数据库创建语句
SHOW CREATE DATABASE db_name;
```

### 1.3 数据表操作（DDL）

```sql
-- 查看当前数据库所有表
SHOW TABLES;

-- 查看表结构
DESC table_name;

-- 查看建表语句
SHOW CREATE TABLE table_name;

-- 创建表
CREATE TABLE table_name (
    column1 数据类型 [约束],
    column2 数据类型 [约束],
    ...
    -- 最后一列末尾不加逗号
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 修改表名
ALTER TABLE old_name RENAME TO new_name;

-- 添加列
ALTER TABLE table_name ADD COLUMN col_name 数据类型;

-- 修改列类型
ALTER TABLE table_name MODIFY COLUMN col_name 新数据类型;

-- 修改列名和类型
ALTER TABLE table_name CHANGE old_col new_col 新数据类型;

-- 删除列
ALTER TABLE table_name DROP COLUMN col_name;

-- 删除表
DROP TABLE IF EXISTS table_name;

-- 清空表（DDL，不可回滚，自增归零）
TRUNCATE TABLE table_name;
```

### 1.3 举例

```sql
-- 创建用户表
CREATE TABLE tb_user (
    id       INT          NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    username VARCHAR(50)  NOT NULL COMMENT '用户名',
    password VARCHAR(128) NOT NULL COMMENT '密码',
    email    VARCHAR(100) DEFAULT NULL COMMENT '邮箱',
    age      TINYINT UNSIGNED DEFAULT NULL COMMENT '年龄',
    status   TINYINT      NOT NULL DEFAULT 1 COMMENT '状态 1-正常 0-禁用',
    create_time DATETIME  NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    PRIMARY KEY (id),
    UNIQUE KEY uk_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 给表新增一列 phone
ALTER TABLE tb_user ADD COLUMN phone VARCHAR(20) DEFAULT NULL COMMENT '手机号';

-- 修改 email 列长度
ALTER TABLE tb_user MODIFY COLUMN email VARCHAR(200);

-- 删除 phone 列
ALTER TABLE tb_user DROP COLUMN phone;
```

### 1.4 常用数据类型

| **类型** | **说明** | **常用场景** |
| --- | --- | --- |
| INT | 4 字节整数，范围 ±21 亿 | 主键、计数 |
| BIGINT | 8 字节整数 | 大数据量主键、雪花ID |
| TINYINT | 1 字节整数 (0~255 / -128~127) | 状态字段、布尔 |
| DECIMAL(M,D) | 精确小数 | 金额 |
| VARCHAR(N) | 可变长字符串，最大 65535 字节 | 用户名、标题 |
| CHAR(N) | 定长字符串 | 固定长度编码如 MD5 |
| TEXT | 大文本，最大 64KB | 文章内容 |
| DATETIME | 日期时间 YYYY-MM-DD HH:MM:SS | 创建时间、更新时间 |
| TIMESTAMP | 时间戳，受时区影响 | 记录修改时间 |
| DATE | 日期 YYYY-MM-DD | 生日 |
| JSON | JSON 格式数据（MySQL 5.7+） | 灵活结构存储 |

---

## 二、数据操作（DML）

### 2.1 插入数据

```sql
-- 指定列插入
INSERT INTO table_name (col1, col2, col3)
VALUES (val1, val2, val3);

-- 全列插入（值的顺序必须和表结构一致）
INSERT INTO table_name
VALUES (val1, val2, val3, ...);

-- 批量插入（性能优于多条单条 INSERT）
INSERT INTO table_name (col1, col2)
VALUES
    (val1, val2),
    (val3, val4),
    (val5, val6);

-- 插入或更新（主键/唯一键冲突时更新）
INSERT INTO table_name (id, name, email)
VALUES (1, 'Tom', 'tom@mail.com')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    email = VALUES(email);

-- 从查询结果插入
INSERT INTO table_b (col1, col2)
SELECT col1, col2 FROM table_a WHERE condition;
```

### 2.2 更新数据

```sql
-- 基本更新（⚠️ 务必带 WHERE，否则更新全表）
UPDATE table_name
SET col1 = val1, col2 = val2
WHERE condition;
```

### 2.3 删除数据

```sql
-- 删除符合条件的记录（⚠️ 务必带 WHERE）
DELETE FROM table_name WHERE condition;

-- 清空表（推荐用 TRUNCATE，更快且重置自增）
TRUNCATE TABLE table_name;
```

### 2.1~2.3 举例

```sql
-- 插入一条用户
INSERT INTO tb_user (username, password, email, age)
VALUES ('alice', 'abc123', 'alice@mail.com', 25);

-- 批量插入
INSERT INTO tb_user (username, password, age)
VALUES
    ('bob',   'pwd456', 30),
    ('carol', 'pwd789', 28);

-- 更新 alice 的邮箱
UPDATE tb_user
SET email = 'alice_new@mail.com'
WHERE username = 'alice';

-- 删除 age 为 NULL 的记录
DELETE FROM tb_user WHERE age IS NULL;
```

---

## 三、数据查询（DQL）

### 3.1 基础查询

```sql
-- 查询所有列
SELECT * FROM table_name;

-- 查询指定列
SELECT col1, col2 FROM table_name;

-- 去重
SELECT DISTINCT col1 FROM table_name;

-- 起别名
SELECT col1 AS alias1, col2 AS alias2 FROM table_name;
```

### 3.2 条件查询（WHERE）

```sql
-- 比较运算符：=  !=(<>)  >  <  >=  <=
SELECT * FROM tb_user WHERE age >= 18;

-- BETWEEN ... AND ...（包含两端）
SELECT * FROM tb_user WHERE age BETWEEN 18 AND 30;

-- IN
SELECT * FROM tb_user WHERE status IN (1, 2);

-- LIKE 模糊匹配（% 任意多个字符，_ 单个字符）
SELECT * FROM tb_user WHERE username LIKE 'a%';

-- IS NULL / IS NOT NULL
SELECT * FROM tb_user WHERE email IS NOT NULL;

-- AND / OR / NOT
SELECT * FROM tb_user WHERE age > 18 AND status = 1;
```

### 3.3 排序（ORDER BY）

```sql
-- 升序（默认 ASC）
SELECT * FROM tb_user ORDER BY age ASC;

-- 降序
SELECT * FROM tb_user ORDER BY create_time DESC;

-- 多字段排序
SELECT * FROM tb_user ORDER BY status ASC, age DESC;
```

### 3.4 聚合函数

```sql
-- COUNT: 计数    SUM: 求和    AVG: 平均值
-- MAX: 最大值    MIN: 最小值
-- 注意：聚合函数会忽略 NULL 值

SELECT COUNT(*) AS total FROM tb_user;
SELECT AVG(age) AS avg_age FROM tb_user WHERE status = 1;
SELECT MAX(age), MIN(age) FROM tb_user;
```

### 3.5 分组查询（GROUP BY + HAVING）

```sql
-- GROUP BY 按列分组
-- HAVING 对分组后的结果过滤（WHERE 不能用聚合函数，HAVING 可以）
SELECT status, COUNT(*) AS cnt
FROM tb_user
GROUP BY status
HAVING cnt > 5;
```

### 3.6 分页查询（LIMIT）

```sql
-- LIMIT offset, count
-- offset: 起始行的偏移量（从 0 开始，即跳过前 offset 行）
-- count:  返回的最大行数（即每页显示多少条记录）
--
-- 💡 前端一般传 pageNum（页码）和 pageSize（每页条数），后端转换公式：
--    offset = (pageNum - 1) * pageSize
--    count  = pageSize
-- 例：pageNum=3, pageSize=10 → LIMIT 20, 10
--
-- 第 1 页（每页 10 条）
SELECT * FROM tb_user LIMIT 0, 10;
-- 第 2 页
SELECT * FROM tb_user LIMIT 10, 10;

-- MySQL 8.0+ 也支持 LIMIT ... OFFSET ...
SELECT * FROM tb_user LIMIT 10 OFFSET 20;
```

### 3.7 多表查询（JOIN）

```sql
-- 内连接（只返回两表匹配的行）
SELECT a.*, b.order_no
FROM tb_user a
INNER JOIN tb_order b ON a.id = b.user_id;

-- 左外连接（返回左表所有行，右表无匹配则为 NULL）
SELECT a.*, b.order_no
FROM tb_user a
LEFT JOIN tb_order b ON a.id = b.user_id;

-- 右外连接
SELECT a.*, b.order_no
FROM tb_user a
RIGHT JOIN tb_order b ON a.id = b.user_id;

-- 自连接（表与自身连接，常用于层级关系）
SELECT a.name AS employee, b.name AS manager
FROM employee a
LEFT JOIN employee b ON a.manager_id = b.id;
```

### 3.8 子查询

```sql
-- 标量子查询（返回单个值）
SELECT * FROM tb_user
WHERE age > (SELECT AVG(age) FROM tb_user);

-- 列子查询（返回一列）
SELECT * FROM tb_user
WHERE id IN (SELECT user_id FROM tb_order WHERE amount > 100);

-- 行子查询
SELECT * FROM tb_user
WHERE (age, status) = (SELECT MAX(age), 1 FROM tb_user);

-- EXISTS 子查询
SELECT * FROM tb_user a
WHERE EXISTS (SELECT 1 FROM tb_order b WHERE b.user_id = a.id);
```

### 3.9 UNION 合并查询

```sql
-- UNION：合并并去重
SELECT name FROM table_a
UNION
SELECT name FROM table_b;

-- UNION ALL：合并不去重（性能更好）
SELECT name FROM table_a
UNION ALL
SELECT name FROM table_b;
```

### 3.10 常用内置函数

字符串函数

```sql
CONCAT('Hello', ' ', 'World')     -- 'Hello World'  拼接
CONCAT_WS('-', '2024', '01', '01') -- '2024-01-01' 带分隔符拼接
SUBSTRING('Hello', 1, 3)           -- 'Hel'  截取
LENGTH('Hello')                    -- 5  字节长度
CHAR_LENGTH('你好')                -- 2  字符长度
UPPER('hello')                     -- 'HELLO'
LOWER('HELLO')                     -- 'hello'
TRIM('  hello  ')                  -- 'hello'  去两端空格
REPLACE('hello', 'l', 'L')        -- 'heLLo'  替换
LPAD('5', 3, '0')                 -- '005'  左填充
```

数值函数

```sql
ROUND(3.1415, 2)   -- 3.14  四舍五入
CEIL(3.1)          -- 4     向上取整
FLOOR(3.9)         -- 3     向下取整
MOD(10, 3)         -- 1     取模
ABS(-5)            -- 5     绝对值
RAND()             -- 0~1 之间随机数
```

日期函数

```sql
NOW()                              -- 当前日期时间
CURDATE()                          -- 当前日期
CURTIME()                          -- 当前时间
DATE_FORMAT(NOW(), '%Y-%m-%d')     -- '2026-03-03'
DATE_ADD(NOW(), INTERVAL 7 DAY)    -- 7 天后
DATEDIFF('2026-03-10', '2026-03-03') -- 7  天数差
YEAR(NOW())                        -- 2026
MONTH(NOW())                       -- 3
```

流程控制函数

```sql
-- IF
SELECT IF(age >= 18, '成年', '未成年') AS label FROM tb_user;

-- IFNULL（如果为 NULL 则返回默认值）
SELECT IFNULL(email, '未填写') FROM tb_user;

-- CASE WHEN
SELECT username,
    CASE status
        WHEN 1 THEN '正常'
        WHEN 0 THEN '禁用'
        ELSE '未知'
    END AS status_text
FROM tb_user;

-- CASE WHEN（范围判断）
SELECT username,
    CASE
        WHEN age < 18 THEN '未成年'
        WHEN age BETWEEN 18 AND 60 THEN '青壮年'
        ELSE '老年'
    END AS age_group
FROM tb_user;
```

---

## 四、约束

### 4.1 约束类型总览

| **约束** | **关键字** | **说明** |
| --- | --- | --- |
| 主键 | `PRIMARY KEY` | 唯一标识，非空且唯一，一张表只能有一个主键 |
| 自增 | `AUTO_INCREMENT` | 配合主键使用，自动递增 |
| 唯一 | `UNIQUE` | 值不可重复（允许多个 NULL） |
| 非空 | `NOT NULL` | 不允许为 NULL |
| 默认 | `DEFAULT` | 未指定值时使用默认值 |
| 检查 | `CHECK`（MySQL 8.0.16+） | 限制列的值范围 |
| 外键 | `FOREIGN KEY` | 关联另一张表的主键/唯一键，保证引用完整性 |

### 4.2 约束使用举例

```sql
-- 建表时添加约束
CREATE TABLE tb_emp (
    id        INT          NOT NULL AUTO_INCREMENT COMMENT '主键',
    name      VARCHAR(50)  NOT NULL COMMENT '姓名',
    age       TINYINT      CHECK (age >= 0 AND age <= 120) COMMENT '年龄',
    phone     CHAR(11)     UNIQUE COMMENT '手机号',
    dept_id   INT          DEFAULT NULL COMMENT '部门ID',
    status    TINYINT      NOT NULL DEFAULT 1 COMMENT '状态',
    PRIMARY KEY (id),
    FOREIGN KEY (dept_id) REFERENCES tb_dept(id)
        ON UPDATE CASCADE    -- 主表更新时级联更新
        ON DELETE SET NULL   -- 主表删除时置 NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 单独添加/删除外键
ALTER TABLE tb_emp ADD CONSTRAINT fk_dept
    FOREIGN KEY (dept_id) REFERENCES tb_dept(id);

ALTER TABLE tb_emp DROP FOREIGN KEY fk_dept;

-- 添加/删除唯一约束
ALTER TABLE tb_emp ADD UNIQUE uk_phone (phone);
ALTER TABLE tb_emp DROP INDEX uk_phone;
```

---

## 五、事务

### 5.1 事务基本概念

<aside>
💡

**事务（Transaction）** 是一组操作的逻辑单元，要么 **全部成功提交**，要么 **全部失败回滚**，保证数据的一致性。

</aside>

### 5.2 事务四大特性（ACID）

| **特性** | **含义** | **实现机制** |
| --- | --- | --- |
| **原子性** (Atomicity) | 事务中的操作要么全成功，要么全失败回滚 | undo log |
| **一致性** (Consistency) | 事务执行前后数据保持一致状态 | 由其他三个特性保证 |
| **隔离性** (Isolation) | 并发事务之间互不干扰 | 锁 + MVCC |
| **持久性** (Durability) | 事务提交后，数据永久保存 | redo log |

### 5.3 事务操作

```sql
-- 查看/设置自动提交（MySQL 默认自动提交）
SELECT @@autocommit;           -- 1 表示开启
SET @@autocommit = 0;          -- 关闭自动提交

-- 方式一：手动管理事务
START TRANSACTION;             -- 或 BEGIN;

-- 执行一系列 SQL
UPDATE account SET balance = balance - 500 WHERE name = 'Alice';
UPDATE account SET balance = balance + 500 WHERE name = 'Bob';

COMMIT;                        -- 提交事务
-- 或
ROLLBACK;                      -- 回滚事务

-- 方式二：使用 SAVEPOINT（部分回滚）
START TRANSACTION;
INSERT INTO tb_order VALUES (...);
SAVEPOINT sp1;                 -- 设置保存点
INSERT INTO tb_order_detail VALUES (...);
ROLLBACK TO sp1;               -- 回滚到保存点（仅撤销 detail 的插入）
COMMIT;
```

### 5.4 事务隔离级别

| **隔离级别** | **脏读** | **不可重复读** | **幻读** |
| --- | --- | --- | --- |
| READ UNCOMMITTED | ✅ 可能 | ✅ 可能 | ✅ 可能 |
| READ COMMITTED | ❌ | ✅ 可能 | ✅ 可能 |
| **REPEATABLE READ（默认）** | ❌ | ❌ | ✅ 可能（InnoDB 通过间隙锁大幅减少） |
| SERIALIZABLE | ❌ | ❌ | ❌ |

```sql
-- 查看当前隔离级别
SELECT @@transaction_isolation;

-- 设置当前会话隔离级别
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;

-- 设置全局隔离级别
SET GLOBAL TRANSACTION ISOLATION LEVEL REPEATABLE READ;
```

### 5.5 并发问题说明

- **脏读**：事务 A 读到了事务 B **尚未提交** 的数据。如果 B 回滚，A 读到的就是无效数据。
- **不可重复读**：事务 A 两次读取同一行，中间事务 B **修改并提交** 了该行，导致 A 两次读取结果不同。
- **幻读**：事务 A 查询一个范围的数据，中间事务 B **插入** 了新行并提交，导致 A 第二次查询多出了"幻行"。

---

## 六、索引

### 6.1 索引基本概念

<aside>
📚

**索引（Index）** 是帮助 MySQL 高效获取数据的 **有序数据结构**。类似书的目录，能极大提升查询速度，但会占用额外存储空间并降低写入性能。InnoDB 默认使用 **B+Tree** 索引结构。

</aside>

### 6.2 索引分类

| **分类** | **关键字** | **说明** |
| --- | --- | --- |
| 主键索引 | `PRIMARY KEY` | 聚簇索引，叶子节点存储整行数据 |
| 唯一索引 | `UNIQUE` | 值唯一，允许一个 NULL |
| 普通索引 | `INDEX` | 最基本的索引，无特殊约束 |
| 联合索引 | `INDEX(col1, col2, ...)` | 多列组合索引，遵循 **最左前缀原则** |
| 全文索引 | `FULLTEXT` | 用于全文搜索（InnoDB 5.6+） |
| 前缀索引 | `INDEX(col(n))` | 只索引字符串前 n 个字符，节省空间 |

### 6.3 索引操作

```sql
-- 创建索引
CREATE INDEX idx_name ON table_name (col_name);
CREATE UNIQUE INDEX uk_email ON table_name (email);
CREATE INDEX idx_name_age ON table_name (name, age);  -- 联合索引

-- 用 ALTER TABLE 创建
ALTER TABLE table_name ADD INDEX idx_name (col_name);
ALTER TABLE table_name ADD FULLTEXT INDEX ft_content (content);

-- 查看表的索引
SHOW INDEX FROM table_name;

-- 删除索引
DROP INDEX idx_name ON table_name;
ALTER TABLE table_name DROP INDEX idx_name;
```

### 6.4 EXPLAIN 执行计划

<aside>
🔍

**EXPLAIN** 用于分析 SQL 查询的执行计划，它不会真正执行 SQL，而是告诉你 MySQL **打算怎么执行**这条查询：用了哪个索引、扫描了多少行、访问类型是啥等。它是 **SQL 性能调优的第一步**，用来判断查询是否命中索引、是否全表扫描、是否需要优化。

</aside>

```sql
-- 在 SELECT 前加 EXPLAIN 查看查询执行计划
EXPLAIN SELECT * FROM tb_user WHERE username = 'alice';
```

### EXPLAIN 关键字段说明

| **字段** | **说明** |
| --- | --- |
| type | 访问类型，性能从好到差：`system > const > eq_ref > ref > range > index > ALL` |
| possible_keys | 可能使用的索引 |
| key | 实际使用的索引 |
| key_len | 索引使用的字节数（越短越好） |
| rows | 预估扫描行数（越少越好） |
| Extra | 额外信息，如 `Using index`（覆盖索引）、`Using filesort`（额外排序） |

### 6.5 索引使用原则

<aside>
⚠️

**索引最佳实践**

</aside>

- **最左前缀原则**：联合索引 `(a, b, c)` 可用于 `a`、`a,b`、`a,b,c` 的查询，但 **不能跳过左侧列**
- **覆盖索引**：查询的列都在索引中，无需回表查主键索引，性能最佳
- **索引失效场景**：
    - 对索引列使用函数或运算：`WHERE YEAR(create_time) = 2026` ❌
    - 字符串不加引号：`WHERE phone = 13800138000` ❌
    - 头部模糊查询：`WHERE name LIKE '%abc'` ❌
    - OR 连接中有一个列无索引，则所有索引都失效
    - NOT IN、NOT EXISTS、!= 在某些情况下索引失效
- **不要过度索引**：索引越多，INSERT/UPDATE/DELETE 越慢
- **区分度高的列** 优先建索引（如手机号），区分度低的（如性别）不适合单独建索引

### 6.6 索引设计举例

```sql
-- 场景：用户表经常按 username 精确查、按 create_time 排序、按 status+age 联合过滤

-- 1. username 唯一索引（登录查询）
CREATE UNIQUE INDEX uk_username ON tb_user (username);

-- 2. status + age 联合索引（筛选查询，遵循最左前缀）
CREATE INDEX idx_status_age ON tb_user (status, age);

-- 3. 覆盖索引优化：如果只查 id, username, status
-- 则建联合索引 (status, username) 可避免回表
CREATE INDEX idx_status_username ON tb_user (status, username);

-- 4. 查看执行计划验证索引是否生效
EXPLAIN SELECT id, username FROM tb_user WHERE status = 1;
-- Extra 出现 Using index 表示使用了覆盖索引 ✅
```

---

## 七、锁

### 7.1 锁的分类

| **维度** | **类型** | **说明** |
| --- | --- | --- |
| 按粒度 | 全局锁、表级锁、行级锁 | 粒度越小并发越高，开销越大 |
| 按模式 | 共享锁（S）/ 排他锁（X） | S 锁可共存，X 锁互斥 |
| 按思想 | 乐观锁 / 悲观锁 | 乐观锁通过版本号实现，悲观锁通过加锁实现 |

### 7.2 全局锁 【了解】

```sql
-- 全局读锁（常用于全库备份）
FLUSH TABLES WITH READ LOCK;

-- 解锁
UNLOCK TABLES;

-- 推荐方式：使用 mysqldump --single-transaction（InnoDB 无需全局锁）
-- mysqldump --single-transaction -u root -p db_name > backup.sql
```

### 7.3 表级锁 【了解】

```sql
-- 表读锁（所有会话可读不可写）
LOCK TABLES table_name READ;

-- 表写锁（当前会话可读写，其他会话阻塞）
LOCK TABLES table_name WRITE;

-- 释放
UNLOCK TABLES;

-- 元数据锁（MDL）：MySQL 自动加，SELECT 加 MDL 读锁，DDL 加 MDL 写锁
-- 注意：长事务持有 MDL 读锁时，ALTER TABLE 会被阻塞
```

### 7.4 行级锁（InnoDB）

```sql
-- 共享锁（S 锁）：允许其他事务读，不允许写
SELECT * FROM tb_user WHERE id = 1 LOCK IN SHARE MODE;
-- MySQL 8.0+ 推荐：
SELECT * FROM tb_user WHERE id = 1 FOR SHARE;

-- 排他锁（X 锁）：不允许其他事务读写
SELECT * FROM tb_user WHERE id = 1 FOR UPDATE;

-- 注意：InnoDB 行锁是加在索引上的
-- 如果 WHERE 条件没有走索引，会升级为表锁！
```

### 7.5 间隙锁与临键锁 【了解·面试常问】

```sql
-- 间隙锁（Gap Lock）：锁定索引记录之间的"间隙"，防止幻读
-- 临键锁（Next-Key Lock）= 行锁 + 间隙锁（InnoDB 默认加锁方式）

-- 示例：tb_user 表 id 有值 1, 5, 10
-- 执行以下语句时，InnoDB 不仅锁住 id=5 的行，
-- 还会锁住 (1,5] 和 (5,10) 的间隙，防止其他事务插入
START TRANSACTION;
SELECT * FROM tb_user WHERE id = 5 FOR UPDATE;
-- 此时其他事务 INSERT id=3 会被阻塞
COMMIT;
```

### 7.6 死锁

<aside>
🔒

**死锁**：两个或多个事务互相等待对方持有的锁，导致所有事务都无法继续。InnoDB 有死锁检测机制，会自动回滚代价最小的事务。

</aside>

```sql
-- 查看最近一次死锁信息
SHOW ENGINE INNODB STATUS;

-- 查看当前锁等待
SELECT * FROM performance_schema.data_lock_waits;

-- 查看当前持有的锁
SELECT * FROM performance_schema.data_locks;

-- 设置锁等待超时（单位秒，默认 50）
SET innodb_lock_wait_timeout = 10;
```

### 避免死锁的建议

- 按 **固定顺序** 访问表和行
- **缩小事务范围**，尽快提交
- 合理使用索引，避免行锁升级为表锁
- 高并发场景下降低隔离级别为 READ COMMITTED

### 7.7 乐观锁实现

```sql
-- 乐观锁：通过版本号（version）字段实现，无需数据库锁
-- 适用于读多写少场景

-- 1. 读取数据和版本号
SELECT id, stock, version FROM product WHERE id = 1;
-- 假设 stock=10, version=3

-- 2. 更新时检查版本号是否一致
UPDATE product
SET stock = stock - 1, version = version + 1
WHERE id = 1 AND version = 3;

-- 如果受影响行数为 0，说明被其他事务修改过，需要重试
```

---

## 八、视图

### 8.1 视图基本操作

```sql
-- 创建视图（虚拟表，不存储数据，每次查询时动态生成）
CREATE VIEW v_active_user AS
SELECT id, username, email
FROM tb_user
WHERE status = 1;

-- 查询视图（和查表一样）
SELECT * FROM v_active_user;

-- 修改视图
CREATE OR REPLACE VIEW v_active_user AS
SELECT id, username, email, age
FROM tb_user
WHERE status = 1;

-- 删除视图
DROP VIEW IF EXISTS v_active_user;

-- 查看视图创建语句
SHOW CREATE VIEW v_active_user;
```

### 视图使用场景

```sql
-- 场景 1：简化复杂查询（多表连接）
CREATE VIEW v_user_order AS
SELECT u.username, o.order_no, o.amount, o.create_time
FROM tb_user u
INNER JOIN tb_order o ON u.id = o.user_id;

-- 之后直接查视图即可
SELECT * FROM v_user_order WHERE amount > 100;

-- 场景 2：数据安全（隐藏敏感字段）
CREATE VIEW v_user_safe AS
SELECT id, username, email FROM tb_user;
-- 不暴露 password 字段
```

---

## 九、存储过程与函数

### 9.1 存储过程

```sql
-- 创建存储过程
DELIMITER $$
CREATE PROCEDURE proc_name(
    IN  param1 INT,          -- 输入参数
    OUT param2 VARCHAR(50),  -- 输出参数
    INOUT param3 INT         -- 输入输出参数
)
BEGIN
    -- 变量声明
    DECLARE v_count INT DEFAULT 0;

    -- 业务逻辑
    SELECT COUNT(*) INTO v_count FROM tb_user WHERE status = param1;
    SET param2 = CONCAT('用户数: ', v_count);
    SET param3 = param3 + v_count;
END$$
DELIMITER ;

-- 调用存储过程
SET @out_val = '';
SET @inout_val = 10;
CALL proc_name(1, @out_val, @inout_val);
SELECT @out_val, @inout_val;

-- 删除存储过程
DROP PROCEDURE IF EXISTS proc_name;
```

### 9.2 流程控制 【了解】

```sql
DELIMITER $$
CREATE PROCEDURE proc_demo(IN p_score INT)
BEGIN
    -- IF 判断
    IF p_score >= 90 THEN
        SELECT '优秀' AS grade;
    ELSEIF p_score >= 60 THEN
        SELECT '及格' AS grade;
    ELSE
        SELECT '不及格' AS grade;
    END IF;
END$$
DELIMITER ;

-- WHILE 循环示例：计算 1+2+...+n
DELIMITER $$
CREATE PROCEDURE proc_sum(IN n INT, OUT total INT)
BEGIN
    DECLARE i INT DEFAULT 1;
    SET total = 0;
    WHILE i <= n DO
        SET total = total + i;
        SET i = i + 1;
    END WHILE;
END$$
DELIMITER ;

-- 调用
SET @result = 0;
CALL proc_sum(100, @result);
SELECT @result;  -- 5050
```

### 9.3 实战：存储过程实现一条语句插入多张表（事务保证）

```sql
-- 场景：新增员工时需要同时往 user、staff、attendance 三张表插入数据
-- 使用存储过程 + 事务，保证三表插入要么都成功，要么都失败

DELIMITER $$
CREATE PROCEDURE insertStaffAllTables(
    IN p_id          VARCHAR(64),   -- 员工ID
    IN p_name        VARCHAR(50),   -- 姓名
    IN p_phone       VARCHAR(20),   -- 手机号
    IN p_education   VARCHAR(20),   -- 学历
    IN p_department  VARCHAR(50),   -- 所属部门
    IN p_position    VARCHAR(50),   -- 职位
    IN p_email       VARCHAR(100),  -- 邮箱
    IN p_username    VARCHAR(50),   -- 用户名
    IN p_password    VARCHAR(200),  -- 密码
    IN p_wageCardID  VARCHAR(30),   -- 工资卡号
    IN p_birthday    VARCHAR(20),   -- 生日
    IN p_nativePlace VARCHAR(100),  -- 籍贯
    IN p_major       VARCHAR(50),   -- 专业
    IN p_address     VARCHAR(200),  -- 住址
    IN p_comeTime    VARCHAR(20),   -- 入职时间
    IN p_status      VARCHAR(20),   -- 状态
    IN p_isStaff     VARCHAR(20),   -- 是否在职
    IN p_menulist    VARCHAR(500),  -- 菜单权限
    IN p_btns        VARCHAR(500)   -- 按钮权限
)
BEGIN
    -- 开启事务
    SET autocommit = 0;
    START TRANSACTION;

    -- 1. 插入 user 表（账号信息）
    INSERT INTO `user` (ID, name, username, password, btns, menulist)
    VALUES (p_id, p_name, p_username, p_password, p_btns, p_menulist);

    -- 2. 插入 staff 表（员工详细信息）
    INSERT INTO staff (
        ID, phone, education, department,
        position, email,
        wage_card_id, birthday, native_place,
        major, address, come_time, status, is_staff
    ) VALUES (
        p_id, p_phone, p_education, p_department,
        p_position, p_email,
        p_wageCardID, p_birthday, p_nativePlace,
        p_major, p_address, p_comeTime, p_status, p_isStaff
    );

    -- 3. 插入 attendance 表（考勤初始化，其余字段默认 0）
    INSERT INTO attendance (
        ID, leave_day, no_sign, overtime,
        no_log, late1, late2, early1, early2
    ) VALUES (p_id, 0, 0, 0, 0, 0, 0, 0, 0);

    -- 提交事务
    COMMIT;
    SET autocommit = 1;
END$$
DELIMITER ;

-- 💡 在 MyBatis 中通过 CALL 调用存储过程：
-- <insert id="addStaff" statementType="CALLABLE">
--     CALL insertStaffAllTables(
--         #{id, mode=IN, jdbcType=VARCHAR},
--         #{name, mode=IN, jdbcType=VARCHAR},
--         #{phone, mode=IN, jdbcType=VARCHAR},
--         ... 其余参数同理
--     )
-- </insert>
```

### 9.4 游标（Cursor） 【了解】

```sql
-- 游标：逐行处理查询结果集
DELIMITER $$
CREATE PROCEDURE proc_cursor_demo()
BEGIN
    DECLARE v_id INT;
    DECLARE v_name VARCHAR(50);
    DECLARE done INT DEFAULT 0;

    -- 声明游标
    DECLARE cur CURSOR FOR SELECT id, username FROM tb_user WHERE status = 1;
    -- 声明 NOT FOUND 处理器
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;

    OPEN cur;

    read_loop: LOOP
        FETCH cur INTO v_id, v_name;
        IF done THEN
            LEAVE read_loop;
        END IF;
        -- 在这里处理每一行数据
        SELECT v_id, v_name;
    END LOOP;

    CLOSE cur;
END$$
DELIMITER ;
```

---

## 十、触发器 【了解】

### **10.1 作用**

**触发器（Trigger）** 是绑定在表上的一段自动执行的程序，当该表发生 `INSERT`、`UPDATE` 或 `DELETE` 操作时，触发器会在操作 **之前（BEFORE）或之后（AFTER）** 自动触发执行，无需手动调用。

触发器的作用与使用场景

- **自动记录操作日志（审计）**：谁在什么时候改了什么数据，全自动写入日志表
- **数据同步 / 级联更新**：修改一张表时自动同步更新关联表的数据
- **数据校验与约束**：在应用层之外加一层数据库级别的校验保险
- **统计值自动维护**：如订单表插入时自动累加汇总表的金额

> ⚠️ **注意**：触发器在数据库层面静默执行，调试不方便，过多使用会增加维护难度和性能开销。建议只在 **确实需要数据库级别自动化** 的场景下使用，业务逻辑优先放在应用层。
> 

### 10.2 触发器语法

```sql
-- 触发器：在 INSERT/UPDATE/DELETE 操作前后自动执行
-- NEW：新数据（INSERT/UPDATE 可用）
-- OLD：旧数据（UPDATE/DELETE 可用）

-- 创建触发器：插入用户后自动记录日志
DELIMITER $$
CREATE TRIGGER trg_user_insert
AFTER INSERT ON tb_user
FOR EACH ROW
BEGIN
    INSERT INTO tb_user_log (user_id, action, create_time)
    VALUES (NEW.id, 'INSERT', NOW());
END$$
DELIMITER ;

-- 查看触发器
SHOW TRIGGERS;

-- 删除触发器
DROP TRIGGER IF EXISTS trg_user_insert;
```

- 触发器举例
    
    ```sql
    -- 示例：更新用户时记录修改前后的变化
    DELIMITER $$
    CREATE TRIGGER trg_user_update
    AFTER UPDATE ON tb_user
    FOR EACH ROW
    BEGIN
        INSERT INTO tb_user_log (user_id, action, old_data, new_data, create_time)
        VALUES (
            NEW.id,
            'UPDATE',
            CONCAT('name=', OLD.username, ', email=', IFNULL(OLD.email, '')),
            CONCAT('name=', NEW.username, ', email=', IFNULL(NEW.email, '')),
            NOW()
        );
    END$$
    DELIMITER ;
    
    -- 示例：删除用户前备份数据
    DELIMITER $$
    CREATE TRIGGER trg_user_delete
    BEFORE DELETE ON tb_user
    FOR EACH ROW
    BEGIN
        INSERT INTO tb_user_backup
        SELECT OLD.* ;
    END$$
    DELIMITER ;
    ```
    

---

## 十一、用户与权限管理（DCL） 【了解·偏 DBA】

```sql
-- 查看所有用户
SELECT user, host FROM mysql.user;

-- 创建用户
CREATE USER 'dev_user'@'%' IDENTIFIED BY 'StrongPwd123!';
-- '%' 表示任意主机，'localhost' 表示仅本机

-- 修改密码（MySQL 8.0+）
ALTER USER 'dev_user'@'%' IDENTIFIED BY 'NewPwd456!';

-- 删除用户
DROP USER 'dev_user'@'%';

-- 授权
GRANT SELECT, INSERT, UPDATE ON db_name.* TO 'dev_user'@'%';
GRANT ALL PRIVILEGES ON *.* TO 'admin'@'%';  -- 所有权限

-- 查看权限
SHOW GRANTS FOR 'dev_user'@'%';

-- 撤销权限
REVOKE INSERT, UPDATE ON db_name.* FROM 'dev_user'@'%';

-- 刷新权限（使更改立即生效）
FLUSH PRIVILEGES;
```

---

## 十二、性能优化

### 12.1 SQL 优化原则

<aside>
🚀

**核心思路**：减少数据扫描量 → 减少网络传输量 → 减少计算量

</aside>

### 12.2 查询优化清单

- ✅ **避免 SELECT \***：只查询需要的列，减少 IO 和网络开销
- ✅ **用索引列做 WHERE 条件**，避免全表扫描
- ✅ **小表驱动大表**：`IN` 适合子查询结果集小，`EXISTS` 适合外表小
- ✅ **LIMIT 优化深分页**：

```sql
-- ❌ 慢：LIMIT 100000, 10（需扫描 100010 行再丢弃）
SELECT * FROM tb_user LIMIT 100000, 10;

-- ✅ 快：先定位主键再查询（覆盖索引 + 子查询）
SELECT * FROM tb_user
WHERE id >= (SELECT id FROM tb_user ORDER BY id LIMIT 100000, 1)
LIMIT 10;
```

- ✅ **避免在 WHERE 中对索引列做函数/运算**
- ✅ **JOIN 优化**：被驱动表的连接字段需要有索引
- ✅ **UNION ALL 替代 UNION**（不需要去重时）
- ✅ **批量操作**替代循环单条操作

### 12.3 INSERT 优化

```sql
-- ❌ 逐条插入（多次网络往返）
INSERT INTO tb_user (name) VALUES ('a');
INSERT INTO tb_user (name) VALUES ('b');
INSERT INTO tb_user (name) VALUES ('c');

-- ✅ 批量插入（一次网络往返，建议每批 500~1000 条）
INSERT INTO tb_user (name) VALUES ('a'), ('b'), ('c');

-- ✅ 大批量导入使用 LOAD DATA
LOAD DATA INFILE '/path/data.csv'
INTO TABLE tb_user
FIELDS TERMINATED BY ','
LINES TERMINATED BY '\n';

-- ✅ 手动管理事务（避免每条自动提交）
START TRANSACTION;
INSERT INTO tb_user (name) VALUES ('a');
INSERT INTO tb_user (name) VALUES ('b');
INSERT INTO tb_user (name) VALUES ('c');
COMMIT;

-- ✅ 按主键顺序插入（减少页分裂）
```

### 12.4 慢查询日志

```sql
-- 查看慢查询是否开启
SHOW VARIABLES LIKE 'slow_query_log';

-- 开启慢查询日志
SET GLOBAL slow_query_log = 1;

-- 设置慢查询阈值（单位秒，默认 10）
SET GLOBAL long_query_time = 2;

-- 查看慢查询日志位置
SHOW VARIABLES LIKE 'slow_query_log_file';
```

### 12.5 SHOW PROFILE 分析 【了解】

```sql
-- 开启 profiling
SET profiling = 1;

-- 执行查询
SELECT * FROM tb_user WHERE status = 1;

-- 查看所有查询的耗时
SHOW PROFILES;

-- 查看具体某条查询的详细耗时
SHOW PROFILE FOR QUERY 1;

-- 查看 CPU、IO 开销
SHOW PROFILE CPU, BLOCK IO FOR QUERY 1;
```

### 12.6 服务器配置优化 【了解·偏 DBA】

```sql
-- 查看 InnoDB 缓冲池大小（推荐设为物理内存的 60%~80%）
SHOW VARIABLES LIKE 'innodb_buffer_pool_size';

-- 查看最大连接数
SHOW VARIABLES LIKE 'max_connections';

-- 查看当前连接数
SHOW STATUS LIKE 'Threads_connected';

-- 查看表缓存
SHOW VARIABLES LIKE 'table_open_cache';

-- 查看排序缓冲区
SHOW VARIABLES LIKE 'sort_buffer_size';

-- 查看连接缓冲区
SHOW VARIABLES LIKE 'join_buffer_size';

-- 常见优化配置（在 my.cnf / my.ini 中设置）
-- innodb_buffer_pool_size = 4G       # 缓冲池
-- innodb_log_file_size = 256M        # redo log 大小
-- max_connections = 500              # 最大连接数
-- innodb_flush_log_at_trx_commit = 1 # 事务持久化（1最安全）
-- sync_binlog = 1                    # binlog 同步
```

### 12.7 SQL 优化实战举例

```sql
-- 场景：查询最近 7 天注册、状态正常的用户，按创建时间倒序，取前 20 条

-- ❌ 慢查询写法
SELECT * FROM tb_user
WHERE DATE(create_time) >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
  AND status = 1
ORDER BY create_time DESC
LIMIT 20;
-- 问题：DATE(create_time) 对索引列使用函数，索引失效

-- ✅ 优化写法
SELECT id, username, email, create_time FROM tb_user
WHERE create_time >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
  AND status = 1
ORDER BY create_time DESC
LIMIT 20;
-- 改进：1. 不对 create_time 使用函数
--       2. 只查需要的列
--       3. 建立联合索引 (status, create_time)

-- 创建合适的索引
CREATE INDEX idx_status_ctime ON tb_user (status, create_time);
```

---

## 十三、其他实用知识

### 13.1 临时表与内存表 【了解】

```sql
-- 临时表：仅当前会话可见，会话结束自动删除
CREATE TEMPORARY TABLE tmp_result (
    id INT PRIMARY KEY,
    total DECIMAL(10,2)
);
-- 适用于中间计算结果暂存

-- 内存表：所有会话可见，但数据存在内存中，MySQL 重启后数据丢失
CREATE TABLE mem_cache (
    id INT PRIMARY KEY,
    data VARCHAR(200)
) ENGINE=MEMORY;
-- 适用于高频读取的缓存数据
```

### 13.2 数据备份与恢复

```bash
# 导出整个数据库
mysqldump -u root -p db_name > db_name_backup.sql

# 导出指定表
mysqldump -u root -p db_name table1 table2 > tables_backup.sql

# 导出所有数据库
mysqldump -u root -p --all-databases > all_backup.sql

# InnoDB 推荐使用 --single-transaction 避免锁表
mysqldump --single-transaction -u root -p db_name > backup.sql

# 恢复数据库
mysql -u root -p db_name < db_name_backup.sql

# 或者在 MySQL 命令行中
# mysql> source /path/to/backup.sql;
```

### 13.3 字符集与排序规则 【了解】

```sql
-- 查看 MySQL 支持的字符集
SHOW CHARACTER SET;

-- 查看当前字符集配置
SHOW VARIABLES LIKE 'character_set%';

-- 推荐使用 utf8mb4（支持 emoji 等 4 字节字符）
-- 创建数据库时指定
CREATE DATABASE db_name
    DEFAULT CHARACTER SET utf8mb4
    COLLATE utf8mb4_general_ci;  -- ci = case insensitive

-- 修改已有数据库字符集
ALTER DATABASE db_name CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

-- 修改已有表字符集
ALTER TABLE table_name CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

### 13.4 日志系统简介

| **日志类型** | **作用** | **说明** |
| --- | --- | --- |
| redo log | 崩溃恢复（持久性） | InnoDB 引擎层，物理日志，循环写入 |
| undo log | 事务回滚 + MVCC | InnoDB 引擎层，逻辑日志 |
| binlog | 主从复制、数据恢复 | Server 层，逻辑日志，追加写入 |
| slow query log | 记录慢查询 SQL | 用于性能分析与优化 |
| general log | 记录所有 SQL | 调试用，生产环境不建议开启 |
| error log | 记录错误和启动信息 | 排查故障 |

### 13.5 InnoDB vs MyISAM 【了解·面试常问】

| **特性** | **InnoDB（推荐）** | **MyISAM** |
| --- | --- | --- |
| 事务支持 | ✅ 支持 | ❌ 不支持 |
| 行级锁 | ✅ 支持 | ❌ 仅表级锁 |
| 外键 | ✅ 支持 | ❌ 不支持 |
| 崩溃恢复 | ✅ redo log | ❌ 容易损坏 |
| MVCC | ✅ 支持 | ❌ 不支持 |
| 全文索引 | ✅ 5.6+ 支持 | ✅ 支持 |
| COUNT(*) 性能 | 需扫描（无缓存计数） | 直接返回（有行数缓存） |