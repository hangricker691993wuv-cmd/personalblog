---
title: MyBatis 核心知识点笔记
date: 2026-03-10 00:00:00
categories:
  - Java
tags:
  - MyBatis
  - Java
  - 持久层框架
---

# MyBatis 核心知识点笔记

<aside>
📘

**MyBatis** 是一款优秀的 **持久层框架**，支持自定义 SQL、存储过程以及高级映射。它免除了几乎所有的 JDBC 代码以及设置参数和获取结果集的工作。本笔记涵盖日常开发中 **最常用、最重要** 的知识点，配有注释和示例。

</aside>

---

## 一、MyBatis 核心配置（mybatis-config.xml）

MyBatis 的全局配置文件，用于设置数据源、事务管理、别名、插件等。**一个项目只有一个**。

### 1.1 基本结构

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE configuration
  PUBLIC "-//mybatis.org//DTD Config 3.0//EN"
  "http://mybatis.org/dtd/mybatis-3-config.dtd">

<!-- 根标签：所有配置都写在这里面 -->
<configuration>

    <!-- properties：引入外部配置文件（如数据库连接信息） -->
    <properties resource="db.properties"/>

    <!-- settings：全局行为设置 -->
    <settings>
        <!-- 开启驼峰命名自动映射，比如数据库 user_name 自动映射到 Java 的 userName -->
        <setting name="mapUnderscoreToCamelCase" value="true"/>
        <!-- 开启延迟加载（按需加载关联对象） -->
        <setting name="lazyLoadingEnabled" value="true"/>
        <!-- 开启二级缓存（默认就是 true） -->
        <setting name="cacheEnabled" value="true"/>
    </settings>

    <!-- typeAliases：给 Java 类型起别名，写 SQL 映射时更简洁 -->
    <typeAliases>
        <!-- 单个别名 -->
        <typeAlias type="com.example.entity.User" alias="User"/>
        <!-- 包扫描：该包下所有类自动以类名（首字母小写）为别名 -->
        <package name="com.example.entity"/>
    </typeAliases>

    <!-- environments：数据源和事务配置 -->
    <environments default="development">
        <environment id="development">
            <!-- JDBC 事务管理 -->
            <transactionManager type="JDBC"/>
            <!-- POOLED 表示使用连接池 -->
            <dataSource type="POOLED">
                <property name="driver" value="${driver}"/>
                <property name="url" value="${url}"/>
                <property name="username" value="${username}"/>
                <property name="password" value="${password}"/>
            </dataSource>
        </environment>
    </environments>

    <!-- mappers：注册 SQL 映射文件 -->
    <mappers>
        <!-- 方式一：指定单个 XML -->
        <mapper resource="mapper/UserMapper.xml"/>
        <!-- 方式二：包扫描（推荐），自动注册该包下所有 Mapper 接口 -->
        <package name="com.example.mapper"/>
    </mappers>

</configuration>
```

### 1.2 常用 settings 一览

| **设置项** | **说明** | **默认值** |
| --- | --- | --- |
| `mapUnderscoreToCamelCase` | 下划线命名 → 驼峰命名自动映射 | false |
| `lazyLoadingEnabled` | 全局延迟加载开关 | false |
| `cacheEnabled` | 二级缓存全局开关 | true |
| `useGeneratedKeys` | 允许 JDBC 自动生成主键 | false |
| `logImpl` | 指定日志实现（如 `STDOUT_LOGGING`） | 未设置 |
- 📌 mapUnderscoreToCamelCase 示例
    
    ```xml
    <!-- 原生 MyBatis 配置（mybatis-config.xml） -->
    <settings>
        <setting name="mapUnderscoreToCamelCase" value="true"/>
    </settings>
    ```
    
    ```yaml
    # Spring Boot 配置（application.yml）
    mybatis:
      configuration:
        map-underscore-to-camel-case: true
    ```
    
    ```java
    // 无需手写 resultMap，MyBatis 自动完成映射
    public class User {
        private String userName;  // ← 自动对应数据库的 user_name 列
        private String userEmail; // ← 自动对应数据库的 user_email 列
    }
    ```
    
- 📌 lazyLoadingEnabled 示例
    
    ```xml
    <!-- 原生 MyBatis 配置（mybatis-config.xml） -->
    <settings>
        <setting name="lazyLoadingEnabled" value="true"/>
    </settings>
    ```
    
    ```yaml
    # Spring Boot 配置（application.yml）
    mybatis:
      configuration:
        lazy-loading-enabled: true
    ```
    
    ```java
    // 查询用户时不会立即加载 orders
    User user = mapper.getUserById(1);  // → 只发出查询 user 的 SQL
    // 只有访问 orders 时才会触发关联查询
    List<Order> orders = user.getOrders();  // → 此时才发出查询 orders 的 SQL
    ```
    
- 📌 cacheEnabled 示例
    
    ```xml
    <!-- 原生 MyBatis 配置（mybatis-config.xml） -->
    <settings>
        <setting name="cacheEnabled" value="true"/>
    </settings>
    ```
    
    ```yaml
    # Spring Boot 配置（application.yml）
    mybatis:
      configuration:
        cache-enabled: true
    ```
    
    ```xml
    <!-- 还需要在对应 Mapper XML 中声明 <cache/> 才能真正生效 -->
    <mapper namespace="com.example.mapper.UserMapper">
        <cache/>
        ...
    </mapper>
    ```
    
- 📌 useGeneratedKeys 示例
    
    ```xml
    <!-- 原生 MyBatis 配置（mybatis-config.xml） -->
    <settings>
        <setting name="useGeneratedKeys" value="true"/>
    </settings>
    ```
    
    ```yaml
    # Spring Boot 配置（application.yml）
    mybatis:
      configuration:
        use-generated-keys: true
    ```
    
    ```xml
    <!-- 开启后，insert 不再需要单独写 useGeneratedKeys="true" -->
    <insert id="insertUser" parameterType="User" keyProperty="id">
        INSERT INTO user(username, password) VALUES(#{username}, #{password})
    </insert>
    ```
    
    ```java
    User user = new User();
    user.setUsername("ricker");
    mapper.insertUser(user);
    System.out.println(user.getId());  // → 自动回填了数据库生成的主键
    ```
    
- 📌 logImpl 示例
    
    ```xml
    <!-- 原生 MyBatis 配置（mybatis-config.xml） -->
    <settings>
        <setting name="logImpl" value="STDOUT_LOGGING"/>
    </settings>
    ```
    
    ```yaml
    # Spring Boot 配置（application.yml）
    mybatis:
      configuration:
        log-impl: org.apache.ibatis.logging.stdout.StdOutImpl
    ```
    
    ```
    // 控制台输出效果：
    ==>  Preparing: SELECT * FROM user WHERE id = ?
    ==> Parameters: 1(Integer)
    <==      Total: 1
    ```
    

---

## 二、Mapper 映射文件（核心重点）

Mapper XML 是编写 SQL 的地方，也是 MyBatis 最核心的部分。

### 2.1 namespace 命名空间

```xml
<!-- namespace 必须与对应的 Mapper 接口全限定名一致！ -->
<mapper namespace="com.example.mapper.UserMapper">
    ...
</mapper>
```

> ⚠️ **注意**：namespace 写错会导致 MyBatis 找不到对应接口方法，直接报 `BindingException`。
> 

### 2.2 基本 CRUD 标签

| **标签** | **用途** | **常用属性** |
| --- | --- | --- |
| `<select>` | 查询 | `id` `resultType` `resultMap` `parameterType` |
| `<insert>` | 插入 | `id` `parameterType` `useGeneratedKeys` `keyProperty` |
| `<update>` | 更新 | `id` `parameterType` |
| `<delete>` | 删除 | `id` `parameterType` |
- 📌 常用属性说明
    
    
    | **属性** | **所属标签** | **说明** |
    | --- | --- | --- |
    | `id` | 所有标签 | **必填**。唯一标识，必须与 Mapper 接口的方法名一致 |
    | `parameterType` | 所有标签 | 传入参数的 Java 类型（如 `int`、`User`、`Map`）。**可省略**，MyBatis 能自动推断 |
    | `resultType` | `<select>` | 查询结果映射到的 Java 类型。列名与属性名一致时使用（简单场景） |
    | `resultMap` | `<select>` | 引用自定义的 `<resultMap>` 映射规则。列名与属性名不一致或有关联映射时使用（复杂场景）。**与 resultType 二选一** |
    | `useGeneratedKeys` | `<insert>` | 设为 `true` 后，数据库自增生成的主键会自动回填到传入的对象中 |
    | `keyProperty` | `<insert>` | 配合 `useGeneratedKeys` 使用，指定主键回填到对象的**哪个属性**（如 `id`） |
- 📌 示例：完整 CRUD 操作
    
    ```xml
    <!-- 根据 ID 查询用户 -->
    <!-- resultType="User"：查询结果的每一行映射为 User 对象 -->
    <!-- parameterType="int"：传入参数类型为 int -->
    <select id="getUserById" parameterType="int" resultType="User">
        SELECT * FROM user WHERE id = #{id}
    </select>
    
    <!-- 插入用户 -->
    <!-- useGeneratedKeys="true"：让数据库自增主键回填到对象中 -->
    <!-- keyProperty="id"：回填到 User 对象的 id 属性 -->
    <insert id="insertUser" parameterType="User"
            useGeneratedKeys="true" keyProperty="id">
        INSERT INTO user(username, password, email)
        VALUES(#{username}, #{password}, #{email})
    </insert>
    
    <!-- 更新用户 -->
    <update id="updateUser" parameterType="User">
        UPDATE user
        SET username = #{username}, email = #{email}
        WHERE id = #{id}
    </update>
    
    <!-- 删除用户 -->
    <delete id="deleteUser" parameterType="int">
        DELETE FROM user WHERE id = #{id}
    </delete>
    ```
    
    对应的 **Mapper 接口**：
    
    ```java
    public interface UserMapper {
        // 方法名必须和 XML 中的 id 一致
        User getUserById(int id);
        int insertUser(User user);   // insert 后 user.getId() 就能拿到自增主键
        int updateUser(User user);
        int deleteUser(int id);
    }
    ```
    

---

## 三、参数传递（#{} vs ${}）

这是面试必考、开发必用的知识点。

| **对比项** | **#{param}** | **${param}** |
| --- | --- | --- |
| **本质** | 预编译占位符（`?`） | 字符串直接拼接 |
| **SQL 注入** | ✅ 安全，防注入 | ❌ 不安全，有注入风险 |
| **使用场景** | **绝大多数情况**（传值） | 动态表名、列名、ORDER BY |
- 📌 示例：#{} 和 ${} 的区别
    
    ```xml
    <!-- ✅ 推荐：使用 #{}，最终 SQL → SELECT * FROM user WHERE id = ?  -->
    <select id="getUserById" resultType="User">
        SELECT * FROM user WHERE id = #{id}
    </select>
    
    <!-- ⚠️ 仅在必要时用 ${}，比如动态排序字段 -->
    <!-- 最终 SQL → SELECT * FROM user ORDER BY username ASC -->
    <!-- 注意：这里不能用 #{}，因为列名不能加引号 -->
    <select id="getUsersSorted" resultType="User">
        SELECT * FROM user ORDER BY ${columnName} ${order}
    </select>
    ```
    

<aside>
⚖️

**@Param vs Map vs POJO 三种传参方式对比**

- **@Param 注解** ⭐ 最推荐：参数少（2~3 个）时使用，语义清晰、编译期可检查
- **Map**：参数不固定或临时拼凑参数时用，缺点是没有类型约束，key 写错编译不报错运行才报错
- **POJO 对象**：参数多且恰好对应某个实体类时用，MyBatis 自动按 getter 取值

**一句话总结**：少量参数用 @Param，大量且有实体类用 POJO，临时凑参数用 Map。

</aside>

### 3.1 多参数传递方式

- 📌 示例：多参数传递的几种方式
    
    **方式一：`@Param` 注解（最推荐）**
    
    ```java
    // 接口方法：用 @Param 给每个参数起名字
    User getUser(@Param("username") String username,
                 @Param("password") String password);
    ```
    
    ```xml
    <!-- XML 中直接用 @Param 的名字 -->
    <select id="getUser" resultType="User">
        SELECT * FROM user
        WHERE username = #{username} AND password = #{password}
    </select>
    ```
    
    **方式二：封装成 Map**
    
    ```java
    // 接口方法：参数类型为 Map
    User getUser(Map<String, Object> map);
    ```
    
    ```xml
    <!-- XML 中用 Map 的 key 作为参数名 -->
    <select id="getUser" parameterType="map" resultType="User">
        SELECT * FROM user
        WHERE username = #{username} AND password = #{password}
    </select>
    ```
    
    ```java
    // 调用时封装参数到 Map
    Map<String, Object> map = new HashMap<>();
    map.put("username", "ricker");   // key 必须和 XML 中的 #{} 名字一致
    map.put("password", "123456");
    User user = mapper.getUser(map);
    ```
    
    **方式三：直接传 POJO 对象**
    
    ```java
    // 如果参数本身就是一个实体类，MyBatis 会自动读取属性名
    int insertUser(User user);
    ```
    
    ```xml
    <!-- #{username} 对应 User 对象的 getUsername() -->
    <insert id="insertUser" parameterType="User">
        INSERT INTO user(username, password) VALUES(#{username}, #{password})
    </insert>
    ```
    

---

## 四、resultMap 结果映射（重点中的重点）

当数据库列名和 Java 属性名不一致时，或者涉及关联查询时，必须用 `resultMap`。

<aside>
⚖️

**resultType vs resultMap 对比**

- **resultType**：直接指定返回的 Java 类型（如 `resultType="User"`）。MyBatis 会 **按列名和属性名自动匹配**。**前提是列名和属性名完全一致**（或开启了驼峰映射）。适合简单查询。
- **resultMap**：手动定义列名 → 属性名的映射关系。**当列名和属性名不一致、或涉及关联对象（一对一、一对多）时必须使用**。虽然写法更复杂，但功能强大得多。

**一句话总结**：能用 resultType 就用 resultType（简洁），列名对不上或有关联关系时就用 resultMap（灵活）。

</aside>

### 4.1 基本映射

- 📌 示例：解决列名与属性名不一致
    
    假设数据库列 `user_name`，Java 属性 `userName`：
    
    ```xml
    <!-- 定义 resultMap -->
    <resultMap id="userMap" type="User">
        <!-- id 标签映射主键（性能优化） -->
        <id column="id" property="id"/>
        <!-- result 标签映射普通列 -->
        <result column="user_name" property="userName"/>
        <result column="user_email" property="userEmail"/>
    </resultMap>
    
    <!-- 使用 resultMap 而非 resultType -->
    <select id="getAllUsers" resultMap="userMap">
        SELECT id, user_name, user_email FROM user
    </select>
    ```
    
    > 💡 **小贴士**：如果你开启了 `mapUnderscoreToCamelCase`，简单的下划线转驼峰就不需要手写 resultMap 了。
    > 

<aside>
⚖️

**association vs collection 对比**

- **association**：映射 **一对一** 关系，Java 属性类型是 **单个对象**（如 `User user`），用 `javaType` 指定类型
- **collection**：映射 **一对多** 关系，Java 属性类型是 **集合**（如 `List<Order> orders`），用 `ofType` 指定集合元素类型

记忆口诀：**一个用 association + javaType，多个用 collection + ofType**

</aside>

### 4.2 一对一关联（association）

- 📌 示例：查询订单同时查出所属用户
    
    ```java
    // Order 实体类中包含一个 User 对象
    public class Order {
        private Integer id;
        private String orderNo;
        private User user;  // 一对一：一个订单属于一个用户
        // getter/setter...
    }
    ```
    
    ```xml
    <resultMap id="orderWithUserMap" type="Order">
        <id column="order_id" property="id"/>
        <result column="order_no" property="orderNo"/>
        <!-- association：一对一映射 -->
        <!-- property：Java 属性名 -->
        <!-- javaType：关联对象的类型 -->
        <association property="user" javaType="User">
            <id column="user_id" property="id"/>
            <result column="username" property="username"/>
            <result column="email" property="email"/>
        </association>
    </resultMap>
    
    <select id="getOrderWithUser" resultMap="orderWithUserMap">
        SELECT o.id AS order_id, o.order_no,
               u.id AS user_id, u.username, u.email
        FROM orders o
        LEFT JOIN user u ON o.user_id = u.id
        WHERE o.id = #{id}
    </select>
    ```
    

### 4.3 一对多关联（collection）

- 📌 示例：查询用户同时查出所有订单
    
    ```java
    public class User {
        private Integer id;
        private String username;
        private List<Order> orders;  // 一对多：一个用户有多个订单
        // getter/setter...
    }
    ```
    
    ```xml
    <resultMap id="userWithOrdersMap" type="User">
        <id column="user_id" property="id"/>
        <result column="username" property="username"/>
        <!-- collection：一对多映射 -->
        <!-- ofType：集合中元素的类型 -->
        <collection property="orders" ofType="Order">
            <id column="order_id" property="id"/>
            <result column="order_no" property="orderNo"/>
        </collection>
    </resultMap>
    
    <select id="getUserWithOrders" resultMap="userWithOrdersMap">
        SELECT u.id AS user_id, u.username,
               o.id AS order_id, o.order_no
        FROM user u
        LEFT JOIN orders o ON u.id = o.user_id
        WHERE u.id = #{id}
    </select>
    ```
    

---

## 五、动态 SQL（开发中用得最多）

MyBatis 动态 SQL 可以根据条件动态拼接 SQL，告别手写字符串拼接。

### 5.1 if 标签

- 📌 示例：条件查询
    
    ```xml
    <!-- 如果 username 不为空就加上这个查询条件 -->
    <select id="findUsers" parameterType="User" resultType="User">
        SELECT * FROM user
        WHERE 1=1
        <!-- test 里写 OGNL 表达式，判断条件是否成立 -->
        <if test="username != null and username != ''">
            AND username LIKE CONCAT('%', #{username}, '%')
        </if>
        <if test="email != null">
            AND email = #{email}
        </if>
    </select>
    ```
    
    > ⚠️ `WHERE 1=1` 是为了避免第一个条件前面多一个 `AND`，但更好的方式是用 `<where>` 标签。
    > 

<aside>
⚖️

**WHERE 1=1 vs <where> 标签对比**

- `WHERE 1=1` 是一种 **偷懒写法**，后面所有条件都可以直接写 `AND ...`，不用担心第一个条件前多了 AND。但它不够优雅，且如果所有条件都不成立，SQL 仍会带上 `WHERE 1=1`（无意义但不报错）。
- `<where>` 标签是 **MyBatis 的推荐写法**：自动加 WHERE、自动去掉首个多余的 AND/OR，如果没有任何条件成立则不会生成 WHERE 子句，SQL 更干净。

**结论**：开发中请 **始终使用 <where> 标签**，抛弃 WHERE 1=1。

</aside>

### 5.2 where 标签

- 📌 示例：自动处理 WHERE 和多余的 AND/OR
    
    ```xml
    <select id="findUsers" parameterType="User" resultType="User">
        SELECT * FROM user
        <!-- where 标签会：
             1. 自动加上 WHERE 关键字
             2. 自动去掉第一个多余的 AND 或 OR -->
        <where>
            <if test="username != null and username != ''">
                AND username LIKE CONCAT('%', #{username}, '%')
            </if>
            <if test="email != null">
                AND email = #{email}
            </if>
        </where>
    </select>
    ```
    

### 5.3 set 标签（用于 UPDATE）

- 📌 示例：动态更新，只更新非空字段
    
    ```xml
    <update id="updateUser" parameterType="User">
        UPDATE user
        <!-- set 标签会：
             1. 自动加上 SET 关键字
             2. 自动去掉最后一个多余的逗号 -->
        <set>
            <if test="username != null">username = #{username},</if>
            <if test="password != null">password = #{password},</if>
            <if test="email != null">email = #{email},</if>
        </set>
        WHERE id = #{id}
    </update>
    ```
    

### 5.4 choose / when / otherwise（类似 switch-case） 🔶 了解即可

> 💡 **与 if 的区别**：`<if>` 是 **多个条件可以同时成立**（类似多个 if-if-if），而 `<choose>` 是 **只选第一个成立的**（类似 if-else if-else）。实际开发中 `<if>` + `<where>` 用得最多，`<choose>` 相对少见，但在"多条件互斥取其一"的场景有用。
> 
- 📌 示例：多条件选择其一
    
    ```xml
    <!-- 类似 Java 的 switch：只会进入第一个匹配的 when -->
    <select id="findUser" resultType="User">
        SELECT * FROM user
        <where>
            <choose>
                <when test="id != null">
                    AND id = #{id}
                </when>
                <when test="username != null">
                    AND username = #{username}
                </when>
                <!-- otherwise 相当于 default -->
                <otherwise>
                    AND status = 'ACTIVE'
                </otherwise>
            </choose>
        </where>
    </select>
    ```
    

### 5.5 foreach 标签（批量操作神器）

- 📌 示例：批量查询 IN 和 批量插入
    
    **批量查询（IN）**
    
    ```java
    // 接口方法
    List<User> getUsersByIds(@Param("ids") List<Integer> ids);
    ```
    
    ```xml
    <!-- foreach 各属性说明：
         collection：要遍历的集合（@Param 的名字）
         item：每次循环的元素变量名
         open/close：循环开始/结束时拼接的字符串
         separator：每个元素之间的分隔符 -->
    <select id="getUsersByIds" resultType="User">
        SELECT * FROM user WHERE id IN
        <foreach collection="ids" item="id"
                 open="(" separator="," close=")">
            #{id}
        </foreach>
    </select>
    <!-- 最终 SQL → SELECT * FROM user WHERE id IN (1, 2, 3) -->
    ```
    
    **批量插入**
    
    ```xml
    <insert id="batchInsert" parameterType="list">
        INSERT INTO user(username, password, email) VALUES
        <foreach collection="list" item="user" separator=",">
            (#{user.username}, #{user.password}, #{user.email})
        </foreach>
    </insert>
    <!-- 最终 SQL → INSERT INTO user(...) VALUES (...), (...), (...) -->
    ```
    

### 5.6 trim 标签（万能修剪器） 🔶 了解即可

> 💡 **与 where/set 的关系**：`<trim>` 是 `<where>` 和 `<set>` 的 **底层通用版本**。实际上 `<where>` 等价于 `<trim prefix="WHERE" prefixOverrides="AND |OR ">`，`<set>` 等价于 `<trim prefix="SET" suffixOverrides=",">`。日常开发直接用 where/set 就够了，只有需要自定义前后缀规则时才用 trim。
> 
- 📌 示例：trim 自定义前后缀
    
    ```xml
    <!-- trim 可以替代 where 和 set，更加灵活 -->
    <!-- prefix：整体加前缀 -->
    <!-- prefixOverrides：去掉内容开头匹配的字符串 -->
    <!-- suffixOverrides：去掉内容结尾匹配的字符串 -->
    <select id="findUsers" resultType="User">
        SELECT * FROM user
        <trim prefix="WHERE" prefixOverrides="AND |OR ">
            <if test="username != null">
                AND username = #{username}
            </if>
            <if test="email != null">
                AND email = #{email}
            </if>
        </trim>
    </select>
    ```
    

### 5.7 sql / include（SQL 片段复用）

- 📌 示例：提取公共字段，避免重复
    
    ```xml
    <!-- 定义可复用的 SQL 片段 -->
    <sql id="userColumns">
        id, username, password, email, create_time
    </sql>
    
    <!-- 通过 include 引用 SQL 片段 -->
    <select id="getAllUsers" resultType="User">
        SELECT <include refid="userColumns"/> FROM user
    </select>
    
    <select id="getUserById" resultType="User">
        SELECT <include refid="userColumns"/> FROM user WHERE id = #{id}
    </select>
    ```
    

---

## 六、MyBatis 缓存机制

### 6.1 一级缓存（SqlSession 级别）

- **默认开启**，同一个 `SqlSession` 内，相同查询只执行一次 SQL
- 执行 `insert`/`update`/`delete` 或调用 `clearCache()` 后缓存失效
- 📌 示例：一级缓存效果
    
    ```java
    SqlSession session = sqlSessionFactory.openSession();
    UserMapper mapper = session.getMapper(UserMapper.class);
    
    // 第一次查询：执行 SQL
    User user1 = mapper.getUserById(1);  // → 发出 SQL
    // 第二次查询：命中一级缓存，不执行 SQL
    User user2 = mapper.getUserById(1);  // → 不发 SQL，直接返回缓存
    
    System.out.println(user1 == user2);  // true，是同一个对象
    
    // 如果中间执行了写操作，缓存失效
    mapper.updateUser(someUser);
    User user3 = mapper.getUserById(1);  // → 重新发出 SQL
    ```
    

### 6.2 二级缓存（Mapper / namespace 级别） 🔶 了解即可

> 💡 **实际生产中较少直接使用 MyBatis 二级缓存**，因为它是 namespace 级别的本地缓存，在分布式环境下无法共享、容易产生脏数据。企业项目中通常用 **Redis** 做分布式缓存来替代。但面试中经常考，需要理解原理。
> 

<aside>
⚖️

**一级缓存 vs 二级缓存 对比**

| 对比项 | 一级缓存 | 二级缓存 |
| --- | --- | --- |
| **作用域** | SqlSession 级别（单次会话） | namespace 级别（跨会话） |
| **默认状态** | ✅ 默认开启 | ❌ 需手动开启 |
| **失效条件** | 增删改操作 / 手动 clearCache / 关闭 Session | 增删改操作 / flushInterval 到期 |
| **序列化要求** | 不需要 | 实体类必须实现 Serializable |
| **生产环境** | 正常使用（Spring 中每次请求一个 Session） | 较少使用，推荐 Redis 替代 |
</aside>

- 跨 `SqlSession` 共享，需要手动开启
- **实体类必须实现 `Serializable` 接口**
- 📌 示例：开启二级缓存
    
    **第一步**：全局配置（一般默认就是 true）
    
    ```xml
    <!-- 原生 MyBatis（mybatis-config.xml） -->
    <settings>
        <setting name="cacheEnabled" value="true"/>
    </settings>
    ```
    
    ```yaml
    # Spring Boot（application.yml）
    mybatis:
      configuration:
        cache-enabled: true
    ```
    
    **第二步**：在 Mapper XML 中添加 `<cache/>`
    
    ```xml
    <mapper namespace="com.example.mapper.UserMapper">
        <!-- 添加这一行即可开启该 namespace 的二级缓存 -->
        <!-- eviction：淘汰策略（LRU 最近最少使用） -->
        <!-- flushInterval：刷新间隔（毫秒） -->
        <!-- size：最多缓存多少个对象 -->
        <!-- readOnly：true 性能好但不安全，false 安全但慢 -->
        <cache eviction="LRU"
               flushInterval="60000"
               size="512"
               readOnly="true"/>
        ...
    </mapper>
    ```
    
    **第三步**：实体类实现 Serializable
    
    ```java
    public class User implements Serializable {
        private static final long serialVersionUID = 1L;
        // ...
    }
    ```
    

---

## 七、分页查询

### 7.1 使用 PageHelper 插件（最常用）

- 📌 示例：PageHelper 分页
    
    **引入依赖**（Maven）
    
    ```xml
    <!-- 原生 MyBatis 用这个 -->
    <dependency>
        <groupId>com.github.pagehelper</groupId>
        <artifactId>pagehelper</artifactId>
        <version>5.3.2</version>
    </dependency>
    
    <!-- ✅ Spring Boot 推荐用 starter（自动配置，无需手动注册插件） -->
    <dependency>
        <groupId>com.github.pagehelper</groupId>
        <artifactId>pagehelper-spring-boot-starter</artifactId>
        <version>1.4.7</version>
    </dependency>
    ```
    
    **配置插件（实际上不用再配置Pagehelper，导入依赖就可直接使用）**
    
    ```xml
    <!-- 原生 MyBatis 配置方式（mybatis-config.xml） -->
    <plugins>
        <plugin interceptor="com.github.pagehelper.PageInterceptor">
            <property name="helperDialect" value="mysql"/>
            <property name="reasonable" value="true"/>
        </plugin>
    </plugins>
    ```
    
    ```yaml
    # Spring Boot 配置方式（application.yml）—— 用了 starter 后只需写这些
    pagehelper:
      helper-dialect: mysql
      reasonable: true
    ```
    
    **使用方式**
    
    ```java
    // 核心：在查询之前调用 startPage，传入 页码 和 每页条数
    PageHelper.startPage(1, 10);  // 第 1 页，每页 10 条
    
    // 紧跟着的第一个查询会被自动分页
    List<User> users = mapper.getAllUsers();
    
    // 用 PageInfo 包装结果，获取分页信息
    PageInfo<User> pageInfo = new PageInfo<>(users);
    System.out.println("总条数：" + pageInfo.getTotal());
    System.out.println("总页数：" + pageInfo.getPages());
    System.out.println("当前页：" + pageInfo.getPageNum());
    System.out.println("是否有下一页：" + pageInfo.isHasNextPage());
    ```
    

---

## 八、MyBatis 注解开发（简单 SQL 推荐） 🔶 了解即可

对于简单的 CRUD，可以直接在接口方法上写注解，省去 XML。

<aside>
⚖️

**注解开发 vs XML 开发 对比**

| 对比项 | 注解方式 | XML 方式 |
| --- | --- | --- |
| **适用场景** | 简单的单表 CRUD | 复杂 SQL、动态 SQL、多表关联 |
| **可读性** | SQL 和 Java 代码混在一起，复杂时很乱 | SQL 和 Java 分离，职责清晰 |
| **动态 SQL** | ❌ 不支持（只能用 `<script>` 硬写，很丑） | ✅ 完美支持 if/where/foreach 等 |
| **维护性** | 修改 SQL 要重新编译 Java | 修改 XML 不需要重新编译 |

**结论**：企业项目中 **XML 方式占主流**，注解方式作为了解。只有非常简单的查询才考虑用注解。

</aside>

- 📌 示例：常用注解
    
    ```java
    public interface UserMapper {
    
        // 查询
        @Select("SELECT * FROM user WHERE id = #{id}")
        User getUserById(int id);
    
        // 插入，并回填自增主键
        @Insert("INSERT INTO user(username, password) VALUES(#{username}, #{password})")
        @Options(useGeneratedKeys = true, keyProperty = "id")
        int insertUser(User user);
    
        // 更新
        @Update("UPDATE user SET username = #{username} WHERE id = #{id}")
        int updateUser(User user);
    
        // 删除
        @Delete("DELETE FROM user WHERE id = #{id}")
        int deleteUser(int id);
    
        // 结果映射（注解版 resultMap）
        @Results(id = "userMap", value = {
            @Result(id = true, column = "id", property = "id"),
            @Result(column = "user_name", property = "userName"),
            @Result(column = "user_email", property = "userEmail")
        })
        @Select("SELECT * FROM user")
        List<User> getAllUsers();
    }
    ```
    
    > 💡 **建议**：简单 SQL 用注解，复杂 SQL（动态 SQL、多表关联）还是用 XML 更清晰。
    > 

---

## 九、Spring Boot 整合 MyBatis（实战必备）

- 📌 示例：Spring Boot + MyBatis 快速配置
    
    **1. 引入依赖**
    
    ```xml
    <dependency>
        <groupId>org.mybatis.spring.boot</groupId>
        <artifactId>mybatis-spring-boot-starter</artifactId>
        <version>3.0.3</version>
    </dependency>
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>
    ```
    
    **2. application.yml 配置**
    
    ```yaml
    spring:
      datasource:
        driver-class-name: com.mysql.cj.jdbc.Driver
        url: jdbc:mysql://localhost:3306/mydb?useSSL=false&serverTimezone=Asia/Shanghai
        username: root
        password: 123456
    
    mybatis:
      # 映射文件位置
      mapper-locations: classpath:mapper/*.xml
      # 实体类别名包
      type-aliases-package: com.example.entity
      configuration:
        # 开启驼峰映射
        map-underscore-to-camel-case: true
        # 控制台打印 SQL（开发时开启）
        log-impl: org.apache.ibatis.logging.stdout.StdOutImpl
    ```
    
    **3. 启动类加 `@MapperScan`**
    
    ```java
    @SpringBootApplication
    @MapperScan("com.example.mapper")  // 扫描 Mapper 接口所在包
    public class Application {
        public static void main(String[] args) {
            SpringApplication.run(Application.class, args);
        }
    }
    ```
    
    @MapperScan("com.example.mapper")  // 扫描 Mapper 接口所在包
    

---

## 十、常见面试题速记

| **问题** | **答案要点** |
| --- | --- |
| #{} 和 ${} 的区别？ | #{} 预编译防注入；${} 字符串拼接用于动态列名/表名 |
| 一级缓存 vs 二级缓存？ | 一级：SqlSession 级别，默认开启；二级：namespace 级别，需手动开启，跨 Session |
| resultType vs resultMap？ | resultType 用于列名与属性名一致；resultMap 用于不一致或关联映射 |
| MyBatis 延迟加载原理？ | 使用 CGLIB/Javassist 创建代理对象，访问关联属性时才触发 SQL 查询 |
| MyBatis 插件原理？ | 基于 JDK 动态代理，拦截 Executor/StatementHandler/ParameterHandler/ResultSetHandler 的方法 |
| MyBatis 如何防止 SQL 注入？ | 使用 #{} 占位符，底层 PreparedStatement 参数化查询 |