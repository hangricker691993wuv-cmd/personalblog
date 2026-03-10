---
title: SpringCloudAlibaba
date: 2026-03-10
tags:
  - Spring Cloud
  - Spring Cloud Alibaba
  - 微服务
  - 分布式
categories:
  - Java
---

# SpringCloudAlibaba

# 1. 演进

- **单体架构**：所有功能打包在一个应用中，部署简单，但扩展性与维护成本随业务增长而上升。

![image.png](/images/SpringCloudAlibaba/image.png)

- **集群架构**：同一应用多实例部署，通过负载均衡提升吞吐与可用性，但仍是"单体"形态。

![image.png](/images/SpringCloudAlibaba/image%201.png)

- **分布式 / 微服务架构**：按业务拆分为多个服务独立部署，服务之间通过远程调用协作，需配套 **注册中心**、**配置中心**、**链路追踪**、**网关** 等基础设施。

![image.png](/images/SpringCloudAlibaba/image%202.png)

---

# 2. Nacos

> **Nacos**（Dynamic Naming and Configuration Service）：提供 **动态服务发现**、**配置管理** 与 **服务管理** 平台。
> 

**安装启动**

- 下载：Nacos 安装包（如 2.4.3）
- 启动（单机）：`startup.cmd -m standalone`
- 控制台：`http://localhost:8848/nacos`

## 2.1 注册中心（Discovery）

### 2.1.1 服务注册

1. 启动微服务（Spring Boot Web 项目）
2. 引入依赖：`spring-cloud-starter-alibaba-nacos-discovery`
3. 配置 Nacos 地址：`spring.cloud.nacos.server-addr=127.0.0.1:8848`
4. 访问控制台查看注册情况
5. 单机可通过修改端口方式模拟多实例（模拟集群）

### 2.1.2 服务发现

1. 开启服务发现功能：`@EnableDiscoveryClient（主要使用）`
2. 通过 `DiscoveryClient` 获取服务实例列表
3. 或者：`NacosServiceDiscovery` 等（后续通常被框架封装）

---

### 2.1.3 远程调用（负载均衡演进）

示例：订单服务调用商品服务 `/product/{id}`，并逐步增强可用性与扩展性。

常用组件：

- **DiscoveryClient**：获取某服务的实例列表
- **LoadBalancerClient**：从多个实例中按规则选择一个（需要引入 `spring-cloud-starter-loadbalancer`）
- **RestTemplate**：可发起远程 HTTP 调用
- `RestTemplate.getForObject(url, Product.class)` 发请求
- 下单接口示例
    
    Controller：
    
    ```java
    @GetMapping("/create")
    public Order createOrder(@RequestParam("userId") Long userId,
                             @RequestParam("productId") Long productId) {
        Order order = orderService.createOrder(productId, userId);
        return order;
    }
    ```
    
    Service：
    
    ```java
    @Override
    public Order createOrder(Long productId, Long userId) {
        Product product = getProductFromRemote(productId);
        Order order = new Order();
        order.setId(11);
        order.setTotalAmount(product.getPrice().multiply(new BigDecimal(product.getNum())));
        order.setUserId(userId);
        order.setNickName("张三");
        order.setAddress("四川");
        order.setProductList(Arrays.asList(product));
        return order;
    }
    ```
    
    getProductFromRemote()方法：
    
    ```java
        private Product getProductFromRemote(Long productId) {
            //1.获取到商品服务所在的所有机器IP+port
            List<ServiceInstance> instances = discoveryClient.getInstances("service-product");
            ServiceInstance instance = instances.get(0);
            //2.拼接请求地址(远程请求地址)
            String url = "http://"+instance.getHost()+":"+instance.getPort()+"/product/"+productId;
            log.info("远程请求地址:{}",url);
            //3.发送请求
          /*  getForObject() 是 RestTemplate 中最常用的 GET 请求方法之一，有两个核心参数：
            第一个参数 url：要请求的接口地址（比如 http://localhost:9000/product/1）；
            第二个参数 Product.class：指定返回数据要转换成的目标类型（这里是 Product 实体类）*/
          /*Product.class: Java 的泛型擦除机制，让程序运行时无法自动推断出要转换成的具体类型，
            必须通过 Product.class 明确告诉 RestTemplate 要把返回的 JSON 数据转换成哪个类的对象。*/
            Product product = restTemplate.getForObject(url, Product.class);
            return product;
        }
    ```
    

 ****①  **手动拼 URL（DiscoveryClient）**

典型思路：

1. `DiscoveryClient.getInstances("service-product")` 拿到实例列表
2. 选一个实例拿到 `host:port`
3. 拼接 URL 后用 `RestTemplate.getForObject` 发请求

要点：

- `getForObject` 常见 GET 方法：
    - 参数 1：URL
    - 参数 2：返回体映射的目标类型（例如 `Product.class`）

```java
private Product getProductFromRemote(Long productId) {
    List<ServiceInstance> instances = discoveryClient.getInstances("service-product");
    ServiceInstance instance = instances.get(0);
    String url = "http://" + instance.getHost() + ":" + instance.getPort() + "/product/" + productId;
    log.info("远程请求地址:{}", url);
    return restTemplate.getForObject(url, Product.class);
}
```

②  **LoadBalancerClient**

典型思路：

1. `loadBalancerClient.choose("service-product")` 选择实例
2. 拼接 URL 后用 `RestTemplate` 发请求

```java
private Product getProductFromRemoteWithLoadBalance(Long productId) {
    ServiceInstance choose = loadBalancerClient.choose("service-product");
    String url = "http://" + choose.getHost() + ":" + choose.getPort() + "/product/" + productId;
    log.info("远程请求地址:{}", url);
    return restTemplate.getForObject(url, Product.class);
}
```

③ **@LoadBalanced（常用）**

核心点：配置 `RestTemplate` Bean 加上 `@LoadBalanced`，直接用服务名拼 URL，框架自动通过注册中心拿实例列表、通过负载均衡策略选择实例、发起请求完成实例选择与负载均衡。

```java
@LoadBalanced
@Bean
public RestTemplate restTemplate() {
    return new RestTemplate();
}
```

```java
private Product getProductFromRemoteWithLoadBalanceAnnotation(Long productId) {
    String url = "http://service-product/product/" + productId;
    return restTemplate.getForObject(url, Product.class);
}
```

### **2.1.4 面试题：注册中心宕机，远程调用还能成功吗？**

```jsx
**调用过：可以，通过本地缓存的服务列表继续调用，不依赖注册中心。
没调用过：不能，第一次发起远程调用时找不到服务实例，会失败。**
```

![](images/SpringCloudAlibaba/image%203.png)

---

## 2.3 配置中心（Config）

### 2.3.1 接入步骤

1. 引入依赖：`spring-cloud-starter-alibaba-nacos-config`
2. 配置 Nacos 地址
3. 配置 **数据集（Data ID）**，并使用 `spring.config.import` 导入配置
4. 配置读取与刷新方式

### 2.3.2 DataID / Namespace / Group（数据隔离）

需求场景：

- 项目有多套环境：`dev`、`test`、`prod`
- 每个微服务在同一环境下可能有多份配置
- 需要能"按环境切换"并"按需加载"

抽象关系（从大到小）：

- **Namespace**：区分环境（dev / test / prod）
- **Group**：区分微服务
- **Data ID**：具体配置文件（如 `common.properties`、`database.properties`）

Nacos 示例：

![](images/SpringCloudAlibaba/image%204.png)

![](images/SpringCloudAlibaba/image%205.png)

- 配置示例
    
    1）application.yml 多环境配置：
    
    ```yaml
    spring:
      profiles:
        active: dev
      application:
        name: service-order
      cloud:
        nacos:
          server-addr: 127.0.0.1:8848
          config:
    	      # 禁用导入检查
            import-check:
              enabled: false
            namespace: ${spring.profiles.active:public}
    ---
    spring:
      config:
        import:
    	    # 在应用启动时，去 Nacos 服务器上，从 order 这个分组下，
    	    # 把 common.properties 和 application.properties 这两个文件下载下来，
    	    # 作为本应用的配置。
          - nacos:common.properties?group=order
          - nacos:application.properties?group=order
      activate:
        on-profile: dev
    ---
    spring:
      config:
        import:
          - nacos:common.properties?group=order
          - nacos:haha.properties?group=order
      activate:
        on-profile: test
    ---
    spring:
      config:
        import:
          - nacos:common.properties?group=order
          - nacos:hehe.properties?group=order
      activate:
        on-profile: prod
    ```
    
    2）[application.properties](http://application.properties) 最简接入：
    
    ```
    spring.cloud.nacos.server-addr=127.0.0.1:8848
    spring.config.import=nacos:service-order.properties
    ```
    
    3）Data ID 内容示例（`service-order.properties`）：
    
    ```
    # 模拟订单超时
    order.timeout=10min
    # 模拟订单确认
    order.auto-confirm=7d
    ```
    

### 2.3.3 面试题：配置优先级

**思考：Nacos中的数据集和application.properties有相同的配置项，哪个生效？**

![image.png](/images/SpringCloudAlibaba/image%206.png)

- 多份配置合并后形成"生效的配置"。
- 优先级口诀：**先导入优先，外部优先**
- 生效配置进入环境变量，应用从环境变量中获取最终值。

### 2.3.4 动态刷新

① `@Value` + `@RefreshScope`：

- 配合 `@RefreshScope` 让 Bean 在配置变化后刷新，加在配置类上`激活配置刷新`
- 适合少量配置项
- 用 `@Value("${xx}")` 注入配置

```java
@RefreshScope
@RestController
public class OrderController {
    @Value("${order.timeout}")
    String orderTimeout;
    @Value("${order.auto-confirm}")
    String orderAutoConfirm;

    @GetMapping("/config")
    public String config() {
        return "orderTimeout:" + orderTimeout + ", orderAutoConfirm:" + orderAutoConfirm;
    }
}
```

② `@ConfigurationProperties`（推荐）：

- 将配置批量绑定到属性对象中
- 使用时注入该配置类对象读取
- 通常比零散的 `@Value` 更易维护无需 `@RefreshScope` 即可自动刷新。
- 定义配置类：`@ConfigurationProperties(prefix = "order")`

```java
@Component
@ConfigurationProperties(prefix = "order")
@Data
public class OrderProperties {
    String timeout;
    String autoConfirm;
    String dbUrl;
}
```

③ `NacosConfigManager` 监听（自定义逻辑）：

目的：

- 项目启动后动态监听配置文件变化
- 变化后拿到新值并执行自定义逻辑（例如通知、刷新缓存等）
- 在启动类中使用 `NacosConfigManager` 获取 `ConfigService`
- 为指定的 `dataId + group` 添加 Listener
- 在回调中处理变化后的配置内容

```java
@Bean
ApplicationRunner applicationRunner(NacosConfigManager nacosConfigManager) {
    return args -> {
        ConfigService configService = nacosConfigManager.getConfigService();
        configService.addListener("service-order.properties", "DEFAULT_GROUP", new Listener() {
            @Override
            public Executor getExecutor() {
                return Executors.newFixedThreadPool(4);
            }
            @Override
            public void receiveConfigInfo(String configInfo) {
                System.out.println("配置变化：" + configInfo);
                //模拟发送邮件
                System.out.println("邮件通知");
            }
        });
    };
}
```

---

## 2.4 Nacos小结

- **注册中心（Nacos Discovery）**：解决"服务实例在哪里"的问题。
- **远程调用演进**：DiscoveryClient 手动拼地址 → LoadBalancerClient 选择实例 → `@LoadBalanced` 直接用服务名（最常用）。
- **配置中心（Nacos Config）**：解决"配置怎么统一管理、分环境、动态刷新"的问题。
- **数据隔离**：用 Namespace（环境）+ Group（微服务/系统）+ Data ID（配置集）组织配置。
- **动态刷新**：
    - `@RefreshScope + @Value` 适合少量
    - `@ConfigurationProperties` 更推荐
    - `NacosConfigManager` 可做自定义监听与扩展逻辑

# 3. OpenFeign

> **OpenFeign**（Declarative REST Client）：**声明式** HTTP 客户端，通过注解驱动定义远程调用接口，替代**编程式**的 `RestTemplate`，自动集成注册中心与负载均衡。
> 

## 3.1 基本使用

### 3.1.1 接入步骤

1. 引入依赖：`spring-cloud-starter-openfeign`
2. 启动类添加 `@EnableFeignClients`（开启 Feign 客户端扫描）
3. 创建 Feign 接口，使用 `@FeignClient(value = "service-product")` 指定目标服务
4. 在接口中使用 Spring MVC 注解定义请求方式与路径
5. 注入 Feign 接口即可发起远程调用

### 3.1.2 声明式接口定义

核心注解：

- **指定远程地址**：`@FeignClient`（value = 目标微服务名称）
- **指定请求方式**：`@GetMapping`、`@PostMapping`、`@DeleteMapping` ...
- **指定携带数据**：`@RequestHeader`、`@RequestParam`、`@RequestBody` ...
- **指定结果返回**：响应模型类

> MVC 两套使用逻辑：
1. 放到 Controller 上是**接受**这样的请求
2. 放到 FeignClient 上是**发送**这样的请求
> 
- Feign 接口示例
    
    接口定义：
    
    ```java
    //value - 调用的微服务名称
    @FeignClient(value = "service-product")
    public interface ProductFeignClient {
        @GetMapping("/productId/{id}")
        public Product getProductById(@PathVariable("id") Long productId);
    }
    ```
    
    Service 中注入使用：
    
    ```jsx
    public Order createOrder(Long productId, Long userId) {
        //使用feign完成远程调用
        Product product = productFeignClient.getProductById(productId);
        Order order = new Order();
        order.setId(1L);
        //TODO 总金额
        order.setTotalAmount(product.getPrice().multiply(new BigDecimal(product.getNum())));
        order.setUserId(userId);
        order.setNickName("张三");
        order.setAddress("四川");
        //TODO 远程查询商品列表
        order.setProductList(Arrays.asList(product));
        return order;
    }
    ```
    

**使用 OpenFeign 会自动连上注册中心，然后自动负载均衡地挑一个实例发送请求。**

### 3.1.3 调用第三方 API

注意：有些第三方 API 不需要注册中心，例如查询天气（墨迹天气等）。此时 `@FeignClient` 的 `url` 属性可直接指定第三方地址。

### 3.1.4 小技巧 & 面试题

**小技巧：如何编写好 OpenFeign 声明式的远程调用接口**

- **业务 API**：直接复制 Controller 方法即可
- **第三方 API**：根据接口文档确定请求如何发

**面试题：客户端负载均衡与服务端负载均衡区别**

- **客户端负载均衡**（如 OpenFeign + LoadBalancer）：客户端从注册中心获取实例列表 → 自己选择一个 → 发起调用
- **服务端负载均衡**（如 Nginx）：客户端直接请求负载均衡服务器 → 由服务端决定转发给哪个实例

![image.png](/images/SpringCloudAlibaba/image%207.png)

---

## 3.2 进阶配置

### 3.2.1 日志

目的：查看 OpenFeign 远程调用的详细请求信息（URL、Header、Body、响应等），便于调试。

两步配置：

① 设置 Feign 包的日志级别为 `debug`：

```yaml
logging:
  level:
    com.atguigu.order.feign: debug
```

② 在配置类中注册 Feign 日志级别 Bean：

```java
@Bean
Logger.Level feignLoggerLevel() {
    return Logger.Level.FULL;
}
```

### 3.2.2 超时控制

主要控制两个超时：

- **连接超时（connectTimeout）**：商品服务器宕机，连接不上
- **读取超时（readTimeout）**：API 速度慢不返回，读取不到

流程：OpenFeign 发起远程调用 → 限时等待 → 未超时返回正确结果 / 超时则中断调用 → 返回错误信息或兜底数据

![image.png](/images/SpringCloudAlibaba/image%208.png)

### 3.2.3 重试机制

远程调用超时失败后，还可以进行多次尝试，如果某次成功则返回 OK，如果多次依然失败则结束调用，返回错误。

- 默认：`Retryer.NEVER_RETRY`（不重试）
- 开启重试：在配置类中注册 `Retryer.Default` Bean

```java
@Bean
Retryer retryer() {
    return new Retryer.Default();
    // 参数：period(初始间隔100ms), maxPeriod(最大间隔1s), maxAttempts(最大重试次数5)
    // 间隔递增：100ms → ×1.5 → ×1.5 → ×1.5 ...
    // 每次间隔要乘以一个因子
}
```

### 3.2.4 拦截器

目的：在每次 Feign 请求发出前，统一添加 Header 或其他处理逻辑（如添加 Token）。

①通过 `@Component` 注解 ，实现 `RequestInterceptor` 接口（全局生效）：

```java
@Component
public class XTokenRequestInterceptor implements RequestInterceptor {
    @Override
    public void apply(RequestTemplate template) {
        System.out.println("拦截器启动---------");
        template.header("X-Token", UUID.randomUUID().toString());
    }
}
```

② 不使用`@Component` 注解，通过配置文件注册拦截器数组（可以在 `default` 下全局配置，也可以针对**特定服务**单独配置（更灵活））：

```yaml
feign:
  client:
    config:
      default:
        request-interceptors:
          - com.atguigu.order.interceptor.XTokenRequestInterceptor
```

### 3.2.5 Fallback（兜底返回）

目的：在远程调用失败（超时/错误）后返回默认兜底数据，让业务继续往下走。

> ⚠️ 注意：此功能需要整合 **Sentinel** 才能实现。
> 

① 开启 Sentinel 支持：

```yaml
feign:
  sentinel:
    enabled: true
```

② 在 `@FeignClient` 中指定 `fallback` 类：

```java
// fallback = ProductFeignClientFallback.class)
@FeignClient(value = "service-product", fallback = ProductFeignClientFallback.class)
public interface ProductFeignClient {
    @GetMapping("/productId/{id}")
    public Product getProductById(@PathVariable("id") Long productId);
}
```

③ 编写 Fallback 实现类，实现 FeignClient 接口，返回兜底数据。

```jsx
// Fallback方法实现
@Component
public class ProductFeignClientFallback implements ProductFeignClient {
    @Override
    public Product getProductById(Long id) {
        System.out.println("兜底回调....");
        Product product = new Product();
        product.setId(id);
        product.setPrice(new BigDecimal("0"));
        product.setProductName("未知商品");
        product.setNum(0);
        return product;
    }
}
```

远程调用结果分三种情况：

- **正常** → 返回远程结果
- **超时/错误（无 Fallback）** → 返回错误信息
- **超时/错误（有 Fallback）** → 返回兜底数据

![image.png](/images/SpringCloudAlibaba/image%209.png)

---

## 3.3 OpenFeign 小结

- **核心定位**：声明式 HTTP 客户端，用注解代替手写 `RestTemplate` 调用，自动集成注册中心与负载均衡。
- **基本使用**：引入依赖 → `@EnableFeignClients` → 创建 `@FeignClient` 接口 → 注入使用。
- **进阶配置**：
    - **日志**：`Logger.Level.FULL` + 包级别 `debug`，调试远程调用详情
    - **超时控制**：`connectTimeout`（连接超时）+ `readTimeout`（读取超时）
    - **重试机制**：默认不重试，注册 `Retryer.Default` 开启（间隔递增，最大重试 5 次）
    - **拦截器**：实现 `RequestInterceptor`，统一添加 Header 等请求前处理
    - **Fallback**：整合 Sentinel，远程调用失败时返回兜底数据，保障业务可用性

目的：防止服务雪崩 —— 一个服务挂了 → 调用它的服务也跟着卡住 → 再上游的服务也被拖垮 → 像雪崩一样逐层崩溃。

| 手段 | 作用 |
| --- | --- |
| **超时控制** | 不无限等待，到时间就断开，释放线程 |
| **重试机制** | 失败后有限次重试，不行就放弃 |
| **Fallback 兜底** | 调用失败时返回默认数据，不让整条链路崩掉 |

# 4. Sentinel

## 4.1概述以及使用

> **Sentinel**（分布式系统的流量防卫兵）：阿里巴巴开源的 **流量控制** 与 **熔断降级** 组件，核心目标是保障微服务在高并发、故障等场景下的 **稳定性** 与 **可用性**。
> 

**核心概念：**

- **资源（Resource）**：Sentinel 保护的目标，可以是一个接口、一段代码或一次远程调用
- **规则（Rule）**：针对资源制定的保护策略，如流控规则、熔断规则、热点规则等

**安装启动**

- 下载：Sentinel Dashboard（如 1.8.9）
- 启动：`java -jar sentinel-dashboard-1.8.9.jar`
- 控制台：`http://localhost:8080`（默认账号密码均为 `sentinel`）

**工作原理**

![image.png](/images/SpringCloudAlibaba/image%2010.png)

**接入步骤**

1. 引入依赖：`spring-cloud-starter-alibaba-sentinel`
2. 配置 Sentinel 控制台地址：

```yaml
spring:
  cloud:
    sentinel:
      transport:
        dashboard: localhost:8080
```

1. 访问一次接口后，在控制台即可看到对应资源的监控数据

---

## 4.2 异常处理机制

当请求触发 Sentinel 的保护规则（流控、熔断等）时，会抛出 `BlockException`。Sentinel 提供了 **四种异常处理机制** 来捕获和处理这个异常。

![image.png](/images/SpringCloudAlibaba/image%2011.png)

> 核心原则：**有兜底回调就走兜底，没有则交给 Spring Boot 全局异常处理。**
> 

### 4.2.1 Web 接口级（BlockExceptionHandler）

目的：为 Controller 层的 Web 接口提供统一的限流/熔断返回格式，让前端拿到结构化的错误信息。

实现方式：自定义 `BlockExceptionHandler`，统一返回 JSON 格式。

```java
@Component // 注册为 Spring Bean，自动生效
public class MyBlockExceptionHandler implements BlockExceptionHandler {
    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response,
                       String resourceName, // 被保护的资源名称（新版新增参数）
                       BlockException e) throws Exception {
        // 设置响应类型为 JSON
        response.setContentType("application/json;charset=utf-8");
        // 返回 429 状态码（Too Many Requests）
        response.setStatus(429);
        // 默认提示信息
        R result = R.error(429, "请求被限流，请稍后重试");
        // 根据异常类型返回不同提示
        if (e instanceof FlowException) {
            result = R.error(429, "触发流控规则");       // 流控异常
        } else if (e instanceof DegradeException) {
            result = R.error(429, "触发熔断降级");       // 熔断异常
        }
        // 将结果序列化为 JSON 写入响应
        response.getWriter().write(new ObjectMapper().writeValueAsString(result));
    }
}
```

### 4.2.2 @SentinelResource 注解级

目的：标注在 **非 Controller 层**（如 Service）的方法上，将该方法定义为 Sentinel 资源，并可指定 `blockHandler` 兜底回调。

- 违反规则时 → 有 `blockHandler` 就调用兜底方法 → 没有则向上抛出异常交给全局处理
- `blockHandler` 方法必须与原方法在 **同一个类** 中，且参数列表末尾多一个 `BlockException`

```java
//blockHandler = "getProductFallback"
@SentinelResource(value = "getProduct", blockHandler = "getProductFallback")
public Product getProduct(Long id) {
    return productMapper.selectById(id);
}

// 兜底方法：参数与原方法一致 + 末尾加 BlockException
public Product getProductFallback(Long id, BlockException e) {
    Product product = new Product();
    product.setName("兜底商品");
    product.setPrice(BigDecimal.ZERO);
    return product;
}
```

### 4.2.3 OpenFeign 整合

与 `@SentinelResource` 逻辑一致：指定了 `fallback` 就调用兜底，否则向上抛出直到 Spring Boot 全局处理。

配置详见 **3.2.5 Fallback** 部分（`feign.sentinel.enabled=true` + `@FeignClient(fallback = ...)`)。

### 4.2.4 SphU 硬编码（了解）

通过 `SphU.entry("resourceName")` 手动编码的方式定义资源和处理异常，底层源码中经常看到。日常业务开发中较少直接使用。

---

## 4.3 流控规则（Flow Control）

> **流控**（Flow Control）：限制单位时间内通过的请求数量，防止系统被突发流量压垮。
> 

![image.png](/images/SpringCloudAlibaba/image%2012.png)

### 4.3.1 阈值类型

![image.png](/images/SpringCloudAlibaba/image%2013.png)

| 阈值类型 | 含义 | 适用场景 |
| --- | --- | --- |
| **QPS**（推荐） | 每秒查询量，超过阈值的请求被拒绝 | 大多数接口限流场景 |
| **并发线程数** | 同时处理该资源的线程数，超过阈值的请求排队或拒绝 | 业务使用线程池、需要保护线程资源时 |

### 4.3.2 流控模式

**① 直接模式**

对当前资源直接做限制。

![image.png](/images/SpringCloudAlibaba/image%2014.png)

> 举例：给 `/order/create` 设置 QPS 阈值为 5，每秒超过 5 次请求就触发流控。
> 

**② 链路模式**

根据**不同的调用链路**来限制同一个资源。

![image.png](/images/SpringCloudAlibaba/image%2015.png)

> 举例：`createOrder()` 内部调用了 `reduceStock()`。秒杀订单和普通订单都调用 `reduceStock()`，可以只对秒杀链路做限流，普通订单不受影响。
> 

注意：需要关闭 Sentinel 的 Web 上下文统一合并（`spring.cloud.sentinel.web-context-unify=false`），否则所有链路会合并成一个。

- **具体例子：web-context-unify 详解**
    
    **`web-context-unify` 是什么意思？**
    
    Sentinel 默认会把所有 **Spring MVC 的 Web 入口**（Controller 接口）归到同一个上下文（Context）里。也就是说，不管请求是从 `/order/seckill` 进来的还是从 `/order/normal` 进来的，Sentinel 在统计链路时都认为它们是 **同一个入口**。
    
    这就导致一个问题：**链路模式失效**。
    
    **举个例子**
    
    假设你有两个 Controller 接口，它们内部都调用了同一个 Service 方法 `reduceStock()`：
    
    ```java
    /order/seckill  →  reduceStock()   ← 想限流这条链路
    /order/normal   →  reduceStock()   ← 不想限流
    ```
    
    你在 Sentinel 控制台给 `reduceStock` 配了链路模式的流控规则，入口资源指定为 `/order/seckill`。
    
    - **`web-context-unify=true`（默认）**：Sentinel 把所有 Web 请求合并成一个 context，看不到 `/order/seckill` 和 `/order/normal` 是两条不同的链路 → **链路规则不生效**，两条路都会被限或都不被限。
    - **`web-context-unify=false`**：Sentinel 为每个 Web 入口创建独立的 context，能识别出两条不同链路 → **链路规则正常生效**，只限制秒杀链路，普通订单不受影响。
    
    **配置方式**
    
    ```yaml
    spring:
      cloud:
        sentinel:
          web-context-unify: false  # 关闭上下文合并，让每个入口独立
    ```
    
    **简单总结**：默认合并 = 所有入口看起来是"一条路"，链路模式分不出谁是谁；关闭合并 = 每个入口各走各的路，链路限流才能精准生效。
    

**③ 关联模式**

当 **关联资源** 达到阈值时，限制当前资源。适用于资源竞争场景。

![image.png](/images/SpringCloudAlibaba/image%2016.png)

> 举例：`/order/write`（写入）和 `/order/read`（读取）共享数据库连接。当写入量大时，限制读取，优先保障写入操作完成。
> 

### 4.3.3 流控效果

| 流控效果 | 行为 | 说明 |
| --- | --- | --- |
| **快速失败** | 超过阈值直接拒绝，抛出 `FlowException` | 默认效果，最简单直接 |
| **Warm Up** | QPS 从 阈值/3 开始，经过预热时长逐渐升至最大阈值 | 适合系统冷启动（如刚发布或缓存刚重建），避免瞬间流量打满 |
| **匀速排队** | 请求匀速通过（底层：**漏桶算法（了解）**），超过最大等待时间则拒绝 | 适合削峰填谷，把突发请求排成队列均匀处理 |

---

## 4.4 熔断规则（Circuit Breaker）

> **熔断**：当下游服务持续出现问题时，暂时 切断 对它的调用，避免拖垮上游服务，等一段时间后再尝试恢复。
> 

![image.png](/images/SpringCloudAlibaba/image%2017.png)

![image.png](/images/SpringCloudAlibaba/image%2018.png)

- 思考：有无熔断规则显著区别是什么？
    
    没有熔断：**一直硬撑，陪着下游一起死**；
    
    有熔断：**及时止损，保护自己，等对方恢复了再重新连接**。
    

### 4.4.1 断路器工作原理（三种状态）

| 状态 | 行为 | 转换条件 |
| --- | --- | --- |
| **关闭（Closed）** | 正常放行所有请求 | 统计窗口内触发熔断条件 → 转为 **打开** |
| **打开（Open）** | 所有请求直接拒绝（或走兜底） | 经过熔断时长后 → 转为 **半开** |
| **半开（Half-Open）** | 放行一个 **探测请求** 试探下游是否恢复 | 探测成功 → 回到 **关闭**；探测失败 → 回到 **打开** |

### 4.4.2 熔断策略

> **断路器是机制，熔断策略是触发条件**。
> 

**① 慢调用比例**

![image.png](/images/SpringCloudAlibaba/image%2019.png)

- 设定 **最大 RT（响应时间）**，超过该时间的调用视为"慢调用"
- 在统计时长内，慢调用比例超过阈值 → 触发熔断

> 举例：最大 RT = 1000ms，比例阈值 = 0.8，统计时长 = 10s，最小请求数 = 5。
如果 10s 内有 8 个以上请求，且其中超过 80% 的调用耗时 > 5000ms，则触发熔断。
> 

**② 异常比例**

![image.png](/images/SpringCloudAlibaba/image%2020.png)

- 在统计时长内，异常请求占比超过阈值 → 触发熔断

> 举例：比例阈值 = 0.8，统计时长 = 5000ms。
5000ms 内超过 80% 的请求抛出异常，则触发熔断。
> 

**③ 异常数**

![image.png](/images/SpringCloudAlibaba/image%2021.png)

- 在统计时长内，异常请求的绝对数量超过阈值 → 触发熔断

> 举例：异常数阈值 = 10，统计时长 = 5000ms。
5000ms 内出现 10 次以上异常，则触发熔断。
> 

---

## 4.5 热点规则（Parameter Flow Control）

> **热点参数限流**：根据方法参数的**具体值**来做更细粒度的流控。普通流控是对整个接口限流，热点限流可以针对某个参数的某些值单独设阈值。
> 

### 4.5.1 环境搭建

- 必须使用 `@SentinelResource` 标注资源（热点规则不支持纯 Web 路径资源）
- 在 Sentinel 控制台为对应资源添加热点规则

### 4.5.2 热点参数限流示例

> 场景：商品详情接口 `/product/{id}`，大部分商品正常访问（QPS 阈值 100），但爆款商品 `id=1` 需要更严格的限流（QPS 阈值 5）。
> 

```java
@SentinelResource(value = "getProduct", blockHandler = "getProductFallback")
public Product getProduct(Long id) {
    return productMapper.selectById(id);
}
```

- 详细代码示例
    
    ```java
    @GetMapping("/seckill")
    @SentinelResource(value = "seckill-order", fallback = "seckillFallback")
    public Order seckill(@RequestParam("userId") Long userId,
                         @RequestParam("productId") Long productId) {
        Order order = orderService.createOrder(productId, userId);
        order.setId(Long.MAX_VALUE);
        return order;
    }
    
    public Order seckillFallback(Long userId, Long productId, BlockException exception) {
        System.out.println("seckillFallback...|");
        Order order = new Order();
        order.setId(productId);
        order.setUserId(userId);
        order.setAddress("异常信息: " + exception.getClass());
        return order;
    }
    ```
    

在 Sentinel 控制台配置：

- 参数索引：`0`（第一个参数 `id`）
- 单机阈值：`100`（默认 QPS）
- 参数例外项：参数值 `1`，限流阈值 `5`

→ 效果：访问 `id=1` 的商品 QPS 超过 5 就限流，其他商品 QPS 超过 100 才限流。

![image.png](/images/SpringCloudAlibaba/image%2022.png)

![image.png](/images/SpringCloudAlibaba/image%2023.png)

![image.png](/images/SpringCloudAlibaba/image%2024.png)

---

## 4.6 补充：fallback 与 blockHandler 的区别

| 属性 | **blockHandler** | **fallback** |
| --- | --- | --- |
| **触发条件** | 违反 Sentinel 规则（流控、熔断、热点等）抛出 `BlockException` | 方法执行过程中抛出 **业务异常**（如 `NullPointerException`） |
| **作用** | 规则层面的兜底 | 业务层面的兜底 |
| **两者都配置时** | Sentinel 规则异常 → `blockHandler` 优先处理；业务异常 → `fallback` 优先处理 |  |
- 注意：使用fallback时抛出类型应为`Throwable`
    
    为什么 fallback 用 `Throwable` 而不是 `Exception`？
    
    因为 `Throwable` 能接住**一切可能抛出的东西**（包括 `Error` 和 `Exception`），是最"兜底"的类型。Sentinel 的 fallback 设计就是要做到"不管出什么问题都能兜住"，所以参数类型定为 `Throwable`。
    

---

## 4.7 Sentinel 小结

- **核心定位**：流量控制 + 熔断降级组件，防止服务雪崩，保障系统稳定性。
- **异常处理四种机制**：
    - `BlockExceptionHandler`：Web 接口统一返回
    - `@SentinelResource` + `blockHandler`：非 Controller 层的方法级兜底
    - OpenFeign `fallback`：远程调用兜底
    - `SphU` 硬编码：底层方式（了解）
- **流控规则**：
    - 阈值类型：QPS（推荐）/ 并发线程数
    - 流控模式：直接 / 链路 / 关联
    - 流控效果：快速失败 / Warm Up 预热 / 匀速排队
- **熔断规则**：断路器三状态（关闭 → 打开 → 半开），策略有慢调用比例、异常比例、异常数
- **热点规则**：按参数值做精细化限流，适合爆款商品等场景。⚠️ Web 适配模块默认不带热点参数，必须用 `@SentinelResource` 自定义埋点才能生效
- **fallback vs blockHandler**：`blockHandler` 处理规则异常（末尾参数 `BlockException`），`fallback` 处理业务异常（末尾参数 `Throwable`——Java 异常体系顶级父类，能接住所有异常）
- ⚠️ **注意：Sentinel 规则默认只存在内存中，重启后丢失，生产环境需配合持久化方案（如 Nacos）。**

# 5. Gateway

> **Spring Cloud Gateway**：微服务架构中的 **API 网关**，作为所有外部请求的统一入口，提供 **路由转发**、**请求过滤**、**负载均衡**、**跨域处理** 等功能，是前端与后端微服务之间的"门卫"。
> 

**核心概念：**

- **路由（Route）**：网关的基本构建块，定义了"请求从哪来，转发到哪去"，由 ID、目标 URI、断言和过滤器组成
- **断言（Predicate）**：匹配请求的条件（如路径、参数、请求头等），满足条件才会路由到目标服务
- **过滤器（Filter）**：在请求转发前后对请求/响应进行修改（如重写路径、添加请求头、鉴权等）

## 5.1 网关功能与分类

网关是微服务的统一入口，核心功能：

- **路由转发**：根据请求路径将流量分发到不同微服务
- **负载均衡**：结合注册中心，自动在多个服务实例间分配请求
- **统一鉴权**：在网关层统一处理认证和权限校验
- **跨域处理**：集中配置 CORS，无需每个服务单独配置
- **限流熔断**：可整合 Sentinel 在网关层做流量防护

![image.png](/images/SpringCloudAlibaba/image%2025.png)

**网关分类：**

![image.png](/images/SpringCloudAlibaba/image%2026.png)

| 类型 | 代表 | 说明 |
| --- | --- | --- |
| **响应式网关**（推荐） | Spring Cloud Gateway | 基于 WebFlux + Netty，非阻塞异步模型，高并发性能更优 |
| **传统网关** | Zuul 1.x | 基于 Servlet，阻塞式模型，性能相对较低 |

---

## 5.2 创建网关

### 5.2.1 接入步骤

1. 创建 Spring Boot 项目，引入依赖：`spring-cloud-starter-gateway`、`spring-cloud-starter-alibaba-nacos-discovery`
2. 在 `application.yml` 中配置 Nacos 地址、网关端口等基础信息
3. 使用 `spring.profiles.active=router` 激活路由配置文件 `application-router.yml`（路由规则单独管理，便于维护）
4. 启动网关服务，通过网关端口统一访问后端微服务

---

## 5.3 路由（Route）

> **路由**：网关的核心，每条路由定义了一组匹配规则（断言）和目标地址（URI），请求命中规则后被转发到对应微服务。
> 

### 5.3.1 规则配置

路由规则在配置文件中定义，每条路由包含三个要素：

- **id**：路由唯一标识
- **uri**：目标服务地址（`lb://` 前缀表示从注册中心负载均衡获取实例）
- **predicates**：断言条件，决定哪些请求匹配该路由
- 作用表示图
    
    ![image.png](/images/SpringCloudAlibaba/image%2027.png)
    

### 5.3.2 工作原理

请求到达网关后的处理流程：

1. 客户端发送请求到网关
2. **Gateway Handler Mapping**：遍历所有路由，用断言匹配请求
3. 匹配成功后，将请求交给 **Gateway Web Handler**
4. 请求经过 **过滤器链**（前置过滤 → 转发到目标服务 → 后置过滤）
5. 返回响应给客户端

![image.png](/images/SpringCloudAlibaba/image%2028.png)

---

## 5.4 断言（Predicate）

> **断言**：路由匹配的前提条件。只有请求满足断言规则，才会被路由到目标服务。Gateway 内置了多种断言工厂（如 Path、Query、Header、Method 等），也支持自定义。
> 

### 5.4.1 长短写法

断言支持两种配置写法，效果完全相同：

- **短写法**（简洁）：`- Path=/api/order/**`
- **长写法**（可配置更多参数）：使用 `name` + `args` 结构

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: order-route
          uri: lb://service-order
          predicates:
            # 短写法
            # - Path=/api/order/**
            # 长写法
            - name: Path
              args:
                patterns: /api/order/**
                matchTrailingSlash: true
        - id: product-route
          uri: lb://service-product
          predicates:
            - Path=/api/product/**
```

### 5.4.2 Query 断言

根据 **请求参数** 匹配路由，可以指定参数名和参数值（支持正则表达式）。

> 
> 
> 
> **Query 断言**就是根据 URL 里的**查询参数**（就是 `?` 后面那部分）来决定这个请求要不要走这条路由。
> 

举例：请求必须携带参数 `q`，且值匹配 `haha`，才会被路由匹配。

```yaml
predicates:
  - name: Path
    args:
      patterns: /search
  - name: Query
    args:
      param: q
      regexp: haha
```

### 5.4.3 自定义断言工厂

内置断言不够用时，可以自定义断言工厂，实现自定义匹配逻辑。

**实现三要素：**

1. **类名**：必须以 `RoutePredicateFactory` 结尾，前缀即为配置中使用的名称（如 `VipRoutePredicateFactory` → 配置名 `Vip`）
2. **参数映射**：重写 `shortcutFieldOrder()` 方法定义短写法的参数顺序
3. **断言逻辑**：在 `apply()` 方法中编写匹配规则
- 配置示例
    
    ```yaml
    spring:
      cloud:
        gateway:
          routes:
            - id: bing-route
              uri: https://cn.bing.com/
              predicates:
                - name: Path
                  args:
                    patterns: /search
                - name: Query
                  args:
                    param: q
                    regexp: haha
                # 自定义断言：短写法
                # - Vip=user,leifengyang
                # 自定义断言：长写法
                - name: Vip
                  args:
                    param: user
                    value: leifengyang
    ```
    
- 自定义断言工厂代码
    
    ```java
    // 1️⃣ 类名必须以 RoutePredicateFactory 结尾
    //    前缀 "Vip" 就是配置文件中使用的断言名称（- Vip=user,leifengyang）
    // 2️⃣ 必须加 @Component 注册为 Spring Bean，Gateway 才能自动发现
    @Component
    public class VipRoutePredicateFactory
            extends AbstractRoutePredicateFactory<VipRoutePredicateFactory.Config> {
        // 继承 AbstractRoutePredicateFactory，泛型是内部配置类 Config
    
        // 构造方法：告诉父类配置类的类型
        public VipRoutePredicateFactory() {
            super(Config.class);
        }
    
        // 3️⃣ 核心方法：编写断言匹配逻辑
        //    返回一个 Predicate，Gateway 每次收到请求都会调用 test() 判断是否匹配
        @Override
        public Predicate<ServerWebExchange> apply(Config config) {
            return new GatewayPredicate() {
                @Override
                public boolean test(ServerWebExchange serverWebExchange) {
                    // 从请求中获取 ServerHttpRequest 对象
                    ServerHttpRequest request = serverWebExchange.getRequest();
    
                    // 根据配置的参数名（config.param），从 URL 查询参数中取值
                    // 例如：localhost/search?user=leifengyang → 取 "user" 参数的值
                    String first = request.getQueryParams().getFirst(config.param);
    
                    // 判断：参数不为空 且 参数值等于配置的期望值（config.value）
                    // 满足条件返回 true → 路由匹配；不满足返回 false → 路由不匹配
                    return StringUtils.hasText(first) && first.equals(config.value);
                }
            };
        }
    
        // 4️⃣ 专门为短写法准备的方法
        //    定义短写法中参数的顺序：- Vip=user,leifengyang
        //    第1个值 "user" 映射到 Config.param
        //    第2个值 "leifengyang" 映射到 Config.value
        @Override
        public List<String> shortcutFieldOrder() {
            return Arrays.asList("param", "value");
        }
    
        // 5️⃣ 配置类：承载从 YAML 中读取的断言参数
        //    Gateway 会自动把配置文件中的 args 或短写法的值注入到这个对象中
        @Validated
        public static class Config {
            @NotEmpty
            private String param;   // 要检查的请求参数名，如 "user"
            @NotEmpty
            private String value;   // 期望的参数值，如 "leifengyang"
            // getter / setter 省略
        }
    }
    ```
    

---

## 5.5 过滤器（Filter）

> **过滤器**：在请求被路由之前或之后，对请求/响应进行处理。可以实现路径重写、添加请求头/响应头、鉴权、日志记录等功能。
> 

Gateway 过滤器分为三个层级：

| 过滤器类型 | 作用范围 | 配置方式 |
| --- | --- | --- |
| **路由过滤器**（`filters`） | 只对当前路由生效 | 配置在某条路由的 `filters` 下 |
| **默认过滤器**（`default-filters`） | 对所有路由生效 | 配置在 `spring.cloud.gateway.default-filters` 下 |
| **全局过滤器**（`GlobalFilter`） | 对所有路由生效 | 编写 Java 类实现 `GlobalFilter` 接口 |

### 5.5.1 路由过滤器（基本使用）

为单条路由配置过滤器。常用内置过滤器：

- **`RewritePath`**：重写请求路径。例如把 `/api/order/xxx` 重写为 `/xxx`，这样 Controller 上无需加 `@RequestMapping("/api/order")`
- **`AddResponseHeader`**：给响应添加自定义 Header响应头

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: order-route
          uri: lb://service-order
          predicates:
            - Path=/api/order/**
          filters:
            - RewritePath=/api/order/?(?<segment>.*), /$\{segment}
            - AddResponseHeader=X-Response-Abc, 123
```

### 5.5.2 默认过滤器（default-filters）

`default-filters`：配置在网关全局，**每一条路由规则都会自动应用**，避免重复配置。

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: order-route
          uri: lb://service-order
          predicates:
            - Path=/api/order/**
          #filters:
            #- RewritePath=/api/order/?(?<segment>.*), /$\{segment}
        - id: product-route
          uri: lb://service-product
          predicates:
            - Path=/api/product/**
          #filters:
            #- RewritePath=/api/product/?(?<segment>.*), /$\{segment}
      # 所有路由都会自动添加此响应头
      default-filters:
        - AddResponseHeader=X-Response-Abc, 123
```

### 5.5.3 全局过滤器（GlobalFilter）

通过编写 Java 类实现 `GlobalFilter` 接口，可以编写任意自定义逻辑（如记录请求耗时、统一鉴权等），对所有路由生效。

- 实现 `GlobalFilter` 接口：编写过滤逻辑
- 实现 `Ordered` 接口：通过 `getOrder()` 控制执行顺序（值越小越先执行）
- `chain.filter(exchange)` 放行请求，`.doFinally()` 中写后置逻辑
- 示例：记录请求耗时的全局过滤器
    
    ```java
    @Slf4j
    @Component
    public class RtGlobalFilter implements GlobalFilter, Ordered {
        @Override
        public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
            ServerHttpRequest request = exchange.getRequest();
            String uri = request.getURI().toString();
            long start = System.currentTimeMillis();
            log.info("请求【{}】开始：时间：{}", uri, start);
            // ====== 以上是前置逻辑 ======
    
            return chain.filter(exchange)
                    .doFinally((result) -> {
                        // ====== 以下是后置逻辑 ======
                        long end = System.currentTimeMillis();
                        log.info("请求【{}】结束：时间：{}，耗时：{}ms", uri, end, end - start);
                    });
        }
    
        @Override
        public int getOrder() {
            return 0;
        }
    }
    ```
    

### 5.5.4 自定义过滤器工厂

目的：不想全局生效，只想给 **某些路由** 单独使用的过滤器，可以自定义过滤器工厂。

> 举例：给订单模块添加一次性令牌，配置为 `- OnceToken=X-Response-Abc, UUID`，其他模块不受影响。
> 
- 自定义过滤器工厂代码
    
    ```java
    // 1️⃣ 类名规则：必须以 GatewayFilterFactory 结尾（这里用 Gateway 结尾也能被识别）
    //    前缀 "OnceToken" 就是配置文件中使用的过滤器名称
    //    即配置中写 "- OnceToken=X-Response-Token, uuid"
    @Component  // 注册为 Spring Bean，Gateway 启动时自动扫描到
    public class OnceTokenGateway extends AbstractNameValueGatewayFilterFactory {
        // 继承 AbstractNameValueGatewayFilterFactory
        // 该父类已内置 NameValueConfig（包含 name 和 value 两个字段）
        // 所以无需自己定义 Config 类和 shortcutFieldOrder()
    
        // 2️⃣ 核心方法：编写过滤逻辑
        //    config.getName() → 配置中的第一个参数（如 "X-Response-Token"）
        //    config.getValue() → 配置中的第二个参数（如 "uuid"）
        @Override
        public GatewayFilter apply(NameValueConfig config) {
            return new GatewayFilter() {
                @Override
                public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
                    // 3️⃣ chain.filter(exchange) 先放行请求，转发到目标微服务
                    //    .then() 表示在响应返回之后再执行后置逻辑（后置过滤器）
                    return chain.filter(exchange).then(Mono.fromRunnable(() -> {
                        // 获取响应对象和响应头
                        ServerHttpResponse response = exchange.getResponse();
                        HttpHeaders headers = response.getHeaders();
    
                        // 读取配置中的 value 值
                        String value = config.getValue();
    
                        // 4️⃣ 根据 value 的值生成不同格式的令牌
                        if ("uuid".equalsIgnoreCase(value)) {
                            // 如果配置的是 "uuid"，生成一个随机 UUID 作为令牌
                            value = UUID.randomUUID().toString();
                        }
                        if ("jwt".equalsIgnoreCase(value)) {
                            // 如果配置的是 "jwt"，生成一个 JWT 格式的令牌（这里是模拟）
                            value = "eyJhbGciOiJIUzI1NiJ9...";
                        }
    
                        // 5️⃣ 将令牌添加到响应头中返回给客户端
                        // 例如：响应头中会多一个 X-Response-Token: 550e8400-e29b-...
                        headers.add(config.getName(), value);
                    }));
                }
            };
        }
    }
    ```
    

### 5.5.5 扩展 - 全局跨域

> **跨域（CORS）**：浏览器的同源策略限制，前端页面无法直接请求不同域名/端口的接口。微服务架构下每个服务端口不同，跨域问题更突出。
> 
- **单体项目**：在 Controller 上加 `@CrossOrigin` 注解
- **微服务架构**：每个服务都配置太麻烦 → 直接在 **网关层统一配置跨域**，一次配置全部搞定

```yaml
spring:
  cloud:
    gateway:
      globalcors:
        cors-configurations:
	        #一般放行所有
          '[/**]':
            allowed-origin-patterns: '*'
            allowed-headers: '*'
            allowed-methods: '*'
```

### 5.5.6 面试题：微服务之间的调用经过网关吗？

```
默认不经过。
网关是对接前端的统一入口，后端微服务之间通过 OpenFeign / RestTemplate 直接调用即可。
如果强制走网关也可以，但多了一跳没有实际意义（了解即可）。
```

---

## 5.6 Gateway 小结

- **核心定位**：微服务的统一入口，基于 WebFlux 的响应式 API 网关，提供路由转发、过滤、负载均衡、跨域等能力。
- **三大核心组件**：
    - **路由（Route）**：定义请求的匹配规则与目标地址（`uri: lb://服务名` 表示负载均衡转发）
    - **断言（Predicate）**：路由的匹配条件，内置 Path、Query、Header 等，支持自定义断言工厂
    - **过滤器（Filter）**：请求/响应的处理链，实现路径重写、添加 Header、鉴权、日志等
- **过滤器三个层级**：
    - 路由过滤器（`filters`）：仅对单条路由生效
    - 默认过滤器（`default-filters`）：对所有路由生效（配置方式）
    - 全局过滤器（`GlobalFilter`）：对所有路由生效（编码方式，可写任意逻辑）
- **自定义扩展**：自定义断言工厂（继承 `AbstractRoutePredicateFactory`）、自定义过滤器工厂（继承 `AbstractNameValueGatewayFilterFactory`）
- **全局跨域**：在网关层统一配置 CORS，无需每个微服务单独处理
- **微服务间调用不经过网关**，网关只面向外部（前端）请求

# 6. Seata

> **Seata**（Simple Extensible Autonomous Transaction Architecture）：阿里巴巴开源的 **分布式事务** 解决方案，核心目标是在微服务架构下保障跨服务的数据一致性。当一次业务操作涉及多个微服务（如下单同时扣库存、扣余额），Seata 确保它们 **要么全部成功，要么全部回滚**。
> 

**核心概念：**

- **TC（Transaction Coordinator / 事务协调器）**：Seata 服务器本身，负责维护全局事务和分支事务的状态，驱动全局提交或回滚
- **TM（Transaction Manager / 事务管理器）**：事务的发起方（通常是调用入口的微服务），负责定义全局事务的范围——开始、提交或回滚全局事务
- **RM（Resource Manager / 资源管理器）**：事务的参与方（每个被调用的微服务），负责管理分支事务，向 TC 注册并汇报分支事务状态
- **全局事务**：由 TM 发起的一次完整业务操作，包含多个分支事务
- **分支事务**：全局事务中每个微服务各自执行的本地事务（例如：订单服务创建订单是一个分支，商品服务扣库存是另一个分支）

## 6.1 环境搭建与接入

**安装启动**

- 下载：Seata Server 安装包
- 启动：`seata-server.bat`
- 控制台：`http://localhost:7091`（7091 是 Web 管理界面端口，**8091 才是 TC 协调通信端口**）

**引入依赖**

```yaml
<dependency>
    <groupId>com.alibaba.cloud</groupId>
    <artifactId>spring-cloud-starter-alibaba-seata</artifactId>
    <version>2023.0.3.2</version>
</dependency>
```

![image.png](/images/SpringCloudAlibaba/image%2029.png)

**配置 TC 地址（Seata服务器）**

在 `resources` 目录下创建 `file.conf`：

```yaml
service {
  #事务服务组映射
  vgroupMapping.default_tx_group = "default"
  #仅当注册中心类型为file时支持，请不要配置多个地址
  default.grouplist = "127.0.0.1:8091"
  #降级开关，当前暂不支持
  enableDegrade = false
  #禁用Seata全局事务
  disableGlobalTransaction = false
}
```

**开启全局事务**

在事务发起方（TM）的业务方法上添加 `@GlobalTransactional` 注解，即可将该方法内的所有远程调用纳入分布式事务管理。各分支事务（RM）会自动向 TC 注册并汇报执行状态。

```java
@GlobalTransactional // 开启 Seata 全局事务，分支事务会自动汇报给 TC
public Order createOrder(Long productId, Long userId) {
    // 远程调用：扣减库存（分支事务1）
    productFeignClient.reduceStock(productId);
    // 本地操作：创建订单（分支事务2）
    Order order = new Order();
    // ...
    return order;
}
```

> 注意：`@EnableFeignClients(basePackages = "com.atguigu.order.feign")` 仍然需要配置以启用 Feign 客户端扫描。
> 

**本地事务测试**

在启动类上加上 `@EnableTransactionManagement`，在方法上加上 `@Transactional`：

| 注解 | 加在哪里 | 作用 |
| --- | --- | --- |
| `@EnableTransactionManagement` | **启动类**上 | 开启 Spring 注解式事务管理功能（"开关"），不开则 `@Transactional` 不生效。**Spring Boot 默认已自动开启**，显式加上更清晰 |
| `@Transactional` | **方法**（或类）上 | 将该方法包裹在一个 **本地数据库事务** 中，方法内所有数据库操作要么全部成功提交，要么遇到异常全部回滚。常用参数：`rollbackFor = Exception.class`（指定哪些异常触发回滚，默认只回滚 `RuntimeException`） |
- 示例代码
    
    ```java
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void deduct(String commodityCode, int count) {
        storageTblMapper.deduct(commodityCode, count);
        if (Objects.equals(5, count)) {
            throw new RuntimeException("内存不足！");
        }
    }
    ```
    

**`@Transactional` 与 `@GlobalTransactional` 的区别：**

|  | `@Transactional` | `@GlobalTransactional` |
| --- | --- | --- |
| **范围** | 单个服务内的本地数据库事务 | 跨多个微服务的分布式事务 |
| **管理者** | Spring 事务管理器 | Seata TC（事务协调器） |
| **回滚能力** | 只能回滚本服务的数据库操作 | 能协调所有参与服务一起回滚 |

> 💡 在 Seata 场景下两者通常 **配合使用**：每个分支事务用 `@Transactional` 保证本地原子性，入口方法用 `@GlobalTransactional` 保证全局一致性。
> 
- 未使用 `@GlobalTransactional` 时：某个分支出错，只有出错的服务回滚，其他服务不会回滚 → **数据不一致**
- 使用 `@GlobalTransactional` 后：某个分支出错，TC 会通知所有分支事务回滚 → **数据一致**

---

## 6.2 架构原理

![image.png](/images/SpringCloudAlibaba/image%2030.png)

**整体流程：**

1. **TM** 向 **TC** 申请开启一个全局事务，TC 生成全局事务 ID（**XID**）
2. XID 在微服务调用链中传播（通过 Feign 请求头自动传递）
3. 每个 **RM** 将本地事务作为分支事务向 TC 注册，并汇报执行结果
4. TM 根据业务执行结果，通知 TC 发起全局 **提交** 或 **回滚**
5. TC 驱动所有分支事务完成提交或回滚

---

## 6.3 AT 模式与二阶提交协议

> **AT 模式**（Auto Transaction）：Seata **默认推荐** 的事务模式，基于 **二阶段提交协议（2PC）** 实现，对业务代码 **无侵入**。核心思想是先让各分支事务本地提交，再由 TC 统一协调最终的提交或回滚。
> 

**关键名词解释：**

| 名词 | 解释 |
| --- | --- |
| **前镜像（Before Image）** | 执行 SQL **之前**，将目标数据的当前状态快照记录下来，用于回滚时恢复数据 |
| **后镜像（After Image）** | 执行 SQL **之后**，将目标数据的新状态快照记录下来，用于回滚前做数据校验 |
| **undo_log** | 回滚日志表，保存前镜像和后镜像数据，每个参与 Seata 的数据库都需要建此表 |
| **全局锁（Global Lock）** | 由 TC 管理的行级锁，锁定被操作的数据行，防止其他全局事务并发修改同一数据。**注意**：这不是 MySQL 的全局锁（锁整个数据库），而是类似 MySQL 行锁级别，只锁操作涉及的数据 |
| **XID** | 全局事务 ID，在整个调用链中传播，用于标识同一个全局事务 |
| **Branch ID** | 分支事务 ID，每个 RM 注册分支时由 TC 分配，用于标识某个分支事务 |

### 6.3.1 二阶提交协议流程

![image.png](/images/SpringCloudAlibaba/image%2031.png)

第一阶段：本地提交（各分支事务独立执行）

每个分支事务（RM）依次执行以下步骤：

1. **生成前镜像**：对即将操作的数据执行 `SELECT`，将当前数据状态记录为前镜像（Before Image）
2. **执行业务 SQL**：
    - MySQL 自动对操作行加 **行锁**（`SELECT ... FOR UPDATE`），锁定数据防止并发修改
    - 执行具体的业务 SQL（INSERT / UPDATE / DELETE）
    - SQL 执行完毕后释放 MySQL 行锁
    
    > 💡 行锁期间：普通 `SELECT` 可以正常读取（取决于隔离级别），但加锁读（`SELECT ... FOR UPDATE`）会被阻塞
    > 
3. **生成后镜像**：将操作后的数据状态记录为后镜像（After Image）
4. **写入 undo_log**：将前镜像和后镜像一起保存到 `undo_log` 表中
5. **向 TC 注册分支 & 申请全局锁**：RM 向 TC 注册当前分支事务，并申请全局锁锁定被操作的数据行，防止其他全局事务修改
6. **本地事务提交**：将业务数据变更和 `undo_log` 记录在 **同一个本地事务** 中一起提交（保证原子性）
7. **向 TC 汇报**：告知 TC 当前分支事务的执行状态（成功 / 失败）

> ⚠️ 关键点：第一阶段就 **真正提交了本地事务**，数据已经落库。这意味着不会长时间持有数据库锁，**不会在第二阶段阻塞数据库**。
> 

**第二阶段：全局提交或回滚（由 TC 统一协调）**

TC 能感知到所有分支事务的状态，根据整体情况决定提交或回滚：

**✅ 情况一：所有分支事务都成功 → 全局提交**

1. TC 通知所有分支事务进行提交
2. 各 RM 收到通知后，将删除 `undo_log` 记录的操作放入 **异步任务队列**
3. **异步 + 批量** 删除对应的 `undo_log` 记录（因为数据已经在第一阶段提交了，不需要额外操作，只需清理日志）

**❌ 情况二：某个分支事务失败 → 全局回滚**

1. TC 通知 **所有** 分支事务进行回滚
2. 各 RM 通过 **XID + Branch ID** 找到对应的 `undo_log` 记录
3. **数据校验**：将后镜像与数据库中的 **当前数据** 进行对比
    - **一致** → 说明数据没有被其他操作篡改，安全执行回滚：用前镜像的数据覆盖当前数据，恢复到操作前的状态
    - **不一致** → 说明数据已被其他操作修改（出现 **脏写**），需要根据配置的策略处理（如人工介入、忽略等）
4. 回滚完成后，删除 `undo_log` 记录

> ⚠️ **全局锁的生命周期**：只要还有分支事务未处理完（提交或回滚），全局锁就 **一直存在**。整个流程全部结束后，全局锁才会被释放。
> 

![image.png](/images/SpringCloudAlibaba/image%2032.png)

---

## 6.4 四种事务模式

| 模式 | 原理简述 | 适用场景 |
| --- | --- | --- |
| **AT 模式**（默认推荐） | 基于二阶段提交，通过 undo_log 自动记录和回滚，对业务 **无侵入** | 大多数业务场景，适合关系型数据库 |
| **TCC 模式** | 业务层面的二阶段：手动实现 **Try**（预留资源）→ **Confirm**（确认提交）/ **Cancel**（取消回滚）三个方法 | 对性能要求高、需要精细控制资源的场景（如资金操作） |
| **Saga 模式** | 长事务方案：每个分支事务提交后，如需回滚则执行预先定义的 **补偿操作**（逆向操作） | 业务流程长、参与方多、无法做资源预留的场景、请假等 |
| **XA 模式** | 基于数据库原生的 XA 协议，由数据库本身保证事务一致性，分支事务在第一阶段 **不提交**，等 TC 通知后才统一提交 | 对一致性要求极高、可接受较长锁定时间的场景 |

---

## 6.5 Seata 小结

- **核心定位**：分布式事务解决方案，保障微服务间跨服务调用的数据一致性。
- **三大角色**：TC（事务协调器 / Seata 服务器）、TM（事务发起方）、RM（事务参与方）
- **接入方式**：引入依赖 → 配置 `file.conf` 指向 TC → 业务方法加 `@GlobalTransactional` 即可
- **AT 模式（默认）**：基于二阶段提交协议，对业务无侵入
    - 第一阶段：生成前后镜像 → 执行业务 SQL → 写入 undo_log → 申请全局锁 → 本地提交 → 向 TC 汇报
    - 第二阶段（提交）：异步批量删除 undo_log
    - 第二阶段（回滚）：校验后镜像 → 用前镜像恢复数据 → 删除 undo_log
- **四种事务模式**：AT（默认无侵入）、TCC（手动三阶段）、Saga（补偿型长事务）、XA（数据库原生协议）
- **关键机制**：全局锁保护数据不被并发篡改；第一阶段即真正提交本地事务，不长时间占用数据库锁