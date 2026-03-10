---
title: FastAPI 入门知识点笔记
date: 2024-01-01
tags:
  - FastAPI
  - Python
  - Web 开发
categories:
  - Python
---

# FastAPI 入门知识点笔记

<aside>
📌

**适合小白的 FastAPI 核心知识点整理**，涵盖安装、路由、请求与响应、数据校验、中间件、数据库等常用内容。

</aside>

---

## 一、FastAPI 简介

- **FastAPI** 是一个基于 Python 3.7+ 的现代 Web 框架，专注于构建 **RESTful API**
- 核心优势：
    - 🚀 **极高性能**（基于 Starlette + Uvicorn，媲美 Node.js / Go）
    - ✅ **自动生成 API 文档**（Swagger UI & ReDoc）
    - 🛡️ **类型安全**（基于 Pydantic 做数据校验）
    - 📦 **开发效率高**，代码量少

---

## 二、安装与启动

### 2.1 安装

```bash
pip install fastapi
pip install uvicorn[standard]
```

### 2.2 最小应用

```python
from fastapi import FastAPI

# 创建 FastAPI 应用实例，所有路由和配置都挂载在这个实例上
app = FastAPI()

# @app.get("/") 是一个装饰器，表示当用户用 GET 方法访问根路径 "/" 时，
# 执行下面的函数
@app.get("/")
def read_root():
    # 返回一个字典，FastAPI 会自动将其转换为 JSON 格式响应给客户端
    return {"message": "Hello, FastAPI!"}
```

### 2.3 启动服务

```bash
# 命令行启动 FastAPI 服务
# uvicorn: ASGI 服务器，负责监听端口和处理 HTTP 请求
# main:app → main 是文件名(main.py)app是文件中的FastAPI()实例变量名
# --reload → 开启热重载，修改代码后服务器自动重启
# （仅用于开发环境，生产环境不要加）
uvicorn main:app --reload
```

- `main` → 文件名 `main.py`
- `app` → FastAPI 实例名
- `--reload` → 代码修改后自动重启（开发模式）

<aside>
💡

启动后访问 `http://127.0.0.1:8000/docs` 即可看到 **自动生成的 Swagger 文档**！

</aside>

---

## 三、路由与请求方法

### 3.1 常用 HTTP 方法装饰器

| **装饰器** | **用途** | **示例场景** |
| --- | --- | --- |
| `@app.get()` | 查询数据 | 获取用户列表 |
| `@app.post()` | 创建数据 | 新增一个用户 |
| `@app.put()` | 全量更新 | 更新用户所有信息 |
| `@app.patch()` | 部分更新 | 只改用户昵称 |
| `@app.delete()` | 删除数据 | 删除一个用户 |

### 3.2 路径参数

```python
# 路径参数示例：{user_id}是一个占位符，
# 用户访问/users/42时，user_id就等于 42
@app.get("/users/{user_id}")
# 类型注解 int，FastAPI 会自动做类型转换和校验
def get_user(user_id: int):  
    return {"user_id": user_id}
```

### 3.3 路径参数 – 类型注解 Path

导入 FastAPI 的 `Path` 函数，可以对路径参数添加**校验规则**和**元数据**（如标题、描述、取值范围等）：

```python
from fastapi import Path

@app.get("/book/{id}")
# Path()用于对路径参数添加额外的校验规则和元数据
# （如标题、描述、取值范围）
# async def: 声明为异步函数，
# 适合有 await 操作的场景（这里没有 await，用 def 也可以）
async def get_book(id: int = Path()):
# f"..."是Python 的 f-string 格式化语法，{id} 会被替换为实际的 id 值
    return {"id": id, "title": f"这是第{id}本书"}
```

常用 `Path()` 参数：

| **参数** | **含义** | **示例** |
| --- | --- | --- |
| `title` | 文档中显示的标题 | `Path(title="书籍ID")` |
| `description` | 参数描述 | `Path(description="书的编号")` |
| `gt` / `ge` / `lt` / `le` | 数值校验 | `Path(gt=0, le=1000)` |

<aside>
💡

`Path()` 与请求体的 `Field()` 用法类似，区别在于 `Path()` 专门用于**路径参数**的校验与元数据声明。同理还有 `Query()` 用于查询参数。

</aside>

### 3.4 查询参数

```python
@app.get("/items")
def get_items(skip: int = 0, limit: int = 10):
# skip:分页参数，表示"跳过"前面多少条数据，默认值为 0（从第一条开始）
#   例：skip=10 表示跳过前 10 条，从第 11 条开始返回
# limit: 分页参数，表示本次最多返回多少条数据，默认值为 10
#   skip 和 limit 搭配使用就能实现分页效果：
#   第1页: skip=0,  limit=10 → 返回第 1~10 条
#   第2页: skip=10, limit=10 → 返回第 11~20 条
#   第3页: skip=20, limit=10 → 返回第 21~30 条
# 这两个参数不在路径中，而是通过 URL 的 ? 后面传递，称为"查询参数"
    return {"skip": skip, "limit": limit}
```

> 访问示例：`/items?skip=0&limit=5`（跳过 0 条，返回 5 条）
> 

### 3.5 查询参数 – 类型注解 Query

导入 FastAPI 的 `Query` 函数，可以对查询参数添加**校验规则**和**元数据**（与 `Path()` 用法类似，但专门用于 `?key=value` 形式的查询参数）：

```python
from fastapi import Query

@app.get("/news")
async def get_news_list(
# Query(0) 表示这是一个查询参数，默认值为 0
# 与直接写 skip: int = 0 的区别是：
# Query() 可以额外添加校验规则和文档描述
  skip: int = Query(0, ge=0, description="跳过前面多少条数据"),
  limit: int = Query(10, ge=1, le=100, description="每页返回数据数"),
):
    return {"skip": skip, "limit": limit}
```

常用 `Query()` 参数：

| **参数** | **含义** | **示例** |
| --- | --- | --- |
| `default`（第一个参数） | 默认值，传 `...` 表示必填 | `Query(0)` / `Query(...)` |
| `gt` / `ge` / `lt` / `le` | 数值校验 | `Query(0, ge=0, le=1000)` |
| `min_length` / `max_length` | 字符串长度校验 | `Query("", min_length=1)` |
| `title` / `description` | 文档元数据 | `Query(description="关键词")` |
| `alias` | URL 中的参数名别名 | `Query(alias="item-query")` |

<aside>
💡

**对比记忆：** `Path()` 用于路径参数 `/{id}`，`Query()` 用于查询参数 `?key=value`，`Field()` 用于 Pydantic 模型字段。三者用法几乎一样，只是作用位置不同。

</aside>

---

## 四、请求体与 Pydantic 模型（重点⭐）

<aside>
🔑

Pydantic 是 FastAPI 的核心，用于**定义数据结构 + 自动校验 + 序列化**。

</aside>

### 4.1 定义请求体模型

```python
from pydantic import BaseModel
from typing import Optional

# 继承 BaseModel 创建数据模型，
# FastAPI 会自动根据这个类校验请求体中的 JSON 数据
class UserCreate(BaseModel):
    name: str          # 必填字段，类型为字符串
    age: int           # 必填字段，类型为整数
# 可选字段，类型为字符串或 None，默认值为 None
    email: Optional[str] = None  
    # Optional[str] 等价于 str | None，表示这个字段可以不传
```

### 4.2 在路由中使用

```python
@app.post("/users")
def create_user(user: UserCreate):
    # 参数 user 的类型是 UserCreate（Pydantic 模型）
    # FastAPI 会自动从请求体中解析 JSON，
    # 并按 UserCreate 的定义做类型校验
    # 如果客户端传的数据不符合模型定义（比如 age 传了字符串），
    # 会自动返回 422 错误
    return {"name": user.name, "age": user.age}
```

### 4.3 常用字段校验

```python
from pydantic import BaseModel, Field

class Item(BaseModel):
    # Field(...) 中的 ... 是 Python 的 Ellipsis 对象，
    # 在这里表示"此字段必填"
    # min_length / max_length: 限制字符串长度
  name: str = Field(..., min_length=1, max_length=50, 
  description="商品名称")
    # gt=0: 价格必须大于(greater than) 0
  price: float = Field(..., gt=0, description="价格必须大于0")
    # default=1: 默认值为 1；ge=1: 必须大于等于(greater or equal) 1
  quantity: int = Field(default=1, ge=1)
```

| **参数** | **含义** |
| --- | --- |
| `...` | 必填字段 |
| `min_length` / `max_length` | 字符串长度限制 |
| `gt` / `ge` / `lt` / `le` | 大于 / 大于等于 / 小于 / 小于等于 |
| `default` | 默认值 |

---

## 五、响应模型

### 5.1 基本用法

```python
class UserOut(BaseModel):
    name: str
    age: int
    # 注意：这里没有 email 字段，所以返回给客户端时 email 会被过滤掉

# response_model=UserOut 告诉 FastAPI：无论函数内部返回了什么，
# 最终响应只包含 UserOut 中定义的字段（name 和 age）
# 这是保护敏感信息（如密码、邮箱）的常用手段
@app.post("/users", response_model=UserOut)
def create_user(user: UserCreate):
    # 虽然 user 对象包含 email，但因为 response_model=UserOut，
    # 返回时会自动过滤，只保留 name 和 age
    return user
```

> `response_model` 可以**过滤敏感字段**（如密码），只返回你想暴露的数据。
> 

### 5.2 返回 HTML 响应

```python
from fastapi.responses import HTMLResponse

@app.get("/page", response_class=HTMLResponse)
async def get_page():
    # response_class=HTMLResponse告诉 FastAPI：
    # 这个接口返回的是HTML而不是JSON
    # 浏览器收到后会直接渲染为网页，而不是显示原始字符串
    html_content = """
    <html>
        <head><title>FastAPI HTML</title></head>
        <body>
            <h1>你好，这是 FastAPI 返回的 HTML 页面！</h1>
            <p>可以用于返回简单的网页、邮件模板预览等场景。</p>
        </body>
    </html>
    """
    return HTMLResponse(content=html_content, status_code=200)
```

<aside>
💡

**使用场景：** 返回简单网页、邮件模板预览、服务状态页等。如果需要完整的模板渲染，可以搭配 `Jinja2Templates` 使用。

</aside>

### 5.3 返回文件响应

```python
from fastapi.responses import FileResponse

@app.get("/download")
async def download_file():
    # FileResponse 用于向客户端发送一个文件
    # path: 服务器上文件的路径
    # filename: 浏览器下载时显示的文件名（不设置则用原始文件名）
    # media_type: 文件的 MIME 类型，
    # "application/octet-stream"表示通用二进制文件，浏览器会触发下载
    return FileResponse(
        path="./files/report.pdf",          # 服务器上的文件路径
        filename="报告.pdf",                 # 下载时显示的文件名
        # MIME 类型，通用二进制流会触发浏览器下载
        media_type="application/octet-stream" 
    )
```

<aside>
💡

**常用 MIME 类型：** `application/pdf`（PDF）、`image/png`（图片）、`text/csv`（CSV 表格）、`application/octet-stream`（强制下载）。如果需要发送内存中动态生成的文件（如导出 Excel），可以用 `StreamingResponse`。

</aside>

### 5.4 自定义统一响应数据格式

在实际项目中，通常不会直接返回原始数据，而是将所有接口的响应封装为**统一的 JSON 格式**，方便前端统一处理：

```python
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Any, Optional

app = FastAPI()

# ===== 1. 定义统一响应模型 =====
class ResponseModel(BaseModel):
    code: int = 200 # 业务状态码（不是 HTTP 状态码），200 表示成功
    message: str = "success"  # 提示信息，用于描述操作结果
    data: Optional[Any] = None# 实际返回的数据,Any表示可以是任意类型

# ===== 2. 封装成功响应的工具函数 =====
def success(data: Any = None, message: str = "success") -> dict:
    """统一成功响应"""
    return ResponseModel(code=200, message=message, data=data)
    .model_dump()

def error(code: int = 400, message: str = "error") -> dict:
    """统一错误响应"""
    return ResponseModel(code=code, message=message, data=None)
    .model_dump()

# ===== 3. 在路由中使用 =====
class UserOut(BaseModel):
    name: str
    age: int

@app.get("/user/{user_id}")
def get_user(user_id: int):
    if user_id > 100:
        # 返回统一错误格式，而不是直接抛出 HTTPException
        return error(code=404, message="用户不存在")
    user = UserOut(name="Alice", age=25)
    # 返回统一成功格式，data 中放实际业务数据
    return success(data=user.model_dump(), message="获取成功")
```

返回结果示例：

```json
// 成功
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "name": "Alice",
        "age": 25
    }
}

// 失败
{
    "code": 404,
    "message": "用户不存在",
    "data": null
}
```

<aside>
💡

**为什么要统一格式？** 前端只需要判断 `code` 字段就能知道请求是否成功，不用根据不同接口写不同的解析逻辑。这是企业级项目中的**最佳实践**。

</aside>

---

## 六、依赖注入（Depends）

<aside>
🧩

依赖注入是 FastAPI 的核心设计模式，用于**复用逻辑**，比如鉴权、数据库连接、分页参数等。

</aside>

```python
from fastapi import Depends

# 定义一个公共函数，封装分页参数（skip 和 limit）
# 这样就不用在每个路由里重复写相同的参数了
def common_params(skip: int = 0, limit: int = 10):
    return {"skip": skip, "limit": limit}

@app.get("/items")
# Depends(common_params)表示：调用此路由前，先执行common_params函数，
# 并将其返回值注入到 params 参数中
def get_items(params: dict = Depends(common_params)):
    return params

@app.get("/users")
# 多个路由可以复用同一个依赖函数，避免代码重复
def get_users(params: dict = Depends(common_params)):
    return params
```

![image.png](/images/FastAPI入门知识点笔记/image.png)

---

## 七、中间件与 CORS

### 7.1 自定义中间件

注意：有多个中间件，多个中间件自底向上执行

```python
from fastapi import Request
import time

# @app.middleware("http") 注册一个 HTTP 中间件
# 中间件会在每个请求到达路由之前和响应返回之后执行，类似于"拦截器"
@app.middleware("http")
async def add_process_time(request: Request, call_next):
    start = time.time()              # 记录请求开始时间
    # call_next 将请求传递给下一个处理程序（路由函数）
    response = await call_next(request)  
    process_time = time.time() - start   # 计算处理耗时
    # 在响应头中添加自定义字段，方便前端或调试工具查看接口耗时
    response.headers["X-Process-Time"] = str(process_time)
    return response
```

### 7.2 跨域配置（CORS）

```python
from fastapi.middleware.cors import CORSMiddleware

# CORS（跨域资源共享）：浏览器默认禁止前端页面访问不同域名的 API
# 添加此中间件后，前端（如 localhost:3000）就能访问后端
#（如 localhost:8000）的接口
app.add_middleware(
    CORSMiddleware,
    # "*"表示允许所有域名访问，生产环境应改为具体域名如
    # ["https://example.com"]
    allow_origins=["*"],        
    allow_credentials=True,     # 是否允许携带 Cookie 等凭证信息
    # 允许的 HTTP 方法，"*" 表示 GET/POST/PUT/DELETE 等全部允许
    allow_methods=["*"],        
    allow_headers=["*"],        # 允许的请求头，"*" 表示全部允许
)
```

---

## 八、异步支持

FastAPI 原生支持 `async/await`，适合 I/O 密集型操作：

```python
@app.get("/async-demo")
async def async_demo():
    # async def 声明异步函数，函数内可以使用await来等待耗时的I/O操作
    # 典型场景：异步数据库查询、调用第三方 API、读写文件等
    # 异步的好处：等待 I/O 时不会阻塞其他请求，提高并发性能
    return {"message": "I'm async!"}
```

<aside>
⚠️

**小贴士：** 如果函数内没有 `await` 操作，用普通 `def` 即可，FastAPI 会自动在线程池中执行。

</aside>

---

## 九、ORM-数据库集成（SQLAlchemy 示例）

### 9.1 安装

```bash
pip install sqlalchemy[asyncio] aiomysql
```

### 9.2 基本流程（异步 + MySQL）

```python
from sqlalchemy.ext.asyncio import create_async_engine
, async_sessionmaker, AsyncSession
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import Integer, String, select
from fastapi import Depends

# ===== 1. 创建异步引擎和会话 =====
# DATABASE_URL: 数据库连接地址，使用 aiomysql 异步驱动连接 MySQL
# 格式：mysql+aiomysql://用户名:密码@主机地址:端口/数据库名
DATABASE_URL = "mysql+aiomysql://root:password@localhost:3306/mydb"
# create_async_engine: 创建异步数据库引擎（对比同步版的 create_engine）
engine = create_async_engine(
	DATABASE_URL, 
	echo=True, # echo=True 会打印 SQL 日志，方便调试
	pool_size=10,  # 设置连接池活跃的连接数
	max_overflow=20  # 允许额外的连接数
)  
# async_sessionmaker: SQLAlchemy 2.0+ 专门的异步会话工厂
#（替代旧的 sessionmaker + class_=AsyncSession）
# expire_on_commit=False: 提交后不过期对象属性，避免异步访问时报错
AsyncSessionLocal = async_sessionmaker(
    bind=engine,  # 绑定数据库引擎
    class_=AsyncSession,  # 指定会话类
    expire_on_commit=False  # 提交后会话不过期，不会重新查询数据库
)
# DeclarativeBase: SQLAlchemy 2.0+ 的 ORM 基类（同步异步通用）
# 用类继承方式替代旧declarative_base()函数,还可以在类中定义公共字段
class Base(DeclarativeBase):
# ===== 公共字段：所有子模型自动继承 =====
# create_time: 记录创建时间，插入数据时自动填充当前时间
# insert_default=func.now():ORM层面,执行INSERT时自动填充（Python 侧）
# default=func.now: 数据库层面的默认值（DDL 中的 DEFAULT NOW()）
# comment: 数据库字段注释，方便 DBA 或其他开发者理解字段含义
    create_time: Mapped[datetime] = mapped_column(
        DateTime, insert_default=func.now(), default=func.now
        , comment="创建时间"
    )
    # update_time: 记录最后修改时间，每次更新数据时自动刷新
    #   onupdate=func.now(): 每次UPDATE时自动将该字段更新为当前时间
    #   其余参数含义同 create_time
    update_time: Mapped[datetime] = mapped_column(
        DateTime, insert_default=func.now(), default=func.now,
        onupdate=func.now(), comment="修改时间"
    )

# ===== 2. 定义 ORM 模型（对应数据库中的表） =====
class User(Base):
    __tablename__ = "users"   # 对应数据库中的表名
    id: Mapped[int] = mapped_column(Integer, primary_key=True
    , index=True)  # 主键，自增，建索引
    # MySQL 中 String 必须指定长度
    name: Mapped[str] = mapped_column(String(50))   
    email: Mapped[str] = mapped_column(String(100))

# 异步方式创建表（需要在启动时调用）
async def init_db():
    async with engine.begin() as conn:
        # run_sync 让同步的 create_all 在异步环境中执行
        await conn.run_sync(Base.metadata.create_all)

# ===== 3. 依赖注入：获取异步数据库会话 =====
async def get_db():
    async with AsyncSessionLocal() as session:
        try:
            yield session  # 返回数据库会话给路由处理函数
            await session.commit()  # 提交事务
        except Exception:
            await session.rollback()  # 有异常，回滚
            raise
        finally:
            await session.close()  # 关闭会话

# ===== 4. 在路由中使用 =====
@app.get("/users")
# db: AsyncSession = Depends(get_db) 拆解理解：
# db: 参数名，代表数据库会话对象，后续用db.execute()等方法操作数据库
# AsyncSession: 类型注解，表示db是一个异步会话对象
# （方便 IDE 提示和类型检查）
# Depends(get_db):依赖注入,FastAPI会在调用此路由前
# 自动执行get_db()函数
#   并将其 yield 出来的 session 赋值给 db
async def get_users(db: AsyncSession = Depends(get_db)):
    # 异步查询：使用 select() 构建查询语句（替代同步的 db.query()）
    result = await db.execute(select(User))
    # scalars().all() 提取所有 User 对象
    return result.scalars().all()
```

<aside>
⚠️

**同步 vs 异步对比：** `create_engine` → `create_async_engine`，`Session` → `AsyncSession`，`db.query()` → `await db.execute(select())`。异步写法更适合 FastAPI 的高并发场景。

**新旧写法对比（2.0+）：** `declarative_base()` → `class Base(DeclarativeBase)`，`Column(Type)` → `Mapped[T] = mapped_column(Type)`，`sessionmaker(class_=AsyncSession)` → `async_sessionmaker()`。新写法支持类型提示，还可以在 Base 中定义公共字段（如 create_time、update_time）。

</aside>

### 9.3 新增数据（Create）

```python
@app.post("/users")
async def create_user(user: UserCreate, db: AsyncSession = Depends(get_db)):
    # 1. 创建 ORM 模型实例（还未写入数据库）
    new_user = User(name=user.name, email=user.email)
    # 💡 简写方式：用 ** 解包 Pydantic 模型的字典，一次性传入所有字段
# user.model_dump() 将 Pydantic 对象转为字典，如 {"name": "Alice", "email": "a@b.com"}
    # **dict是Python 的字典解包语法，等价于 name="Alice", email="a@b.com"
    # 所以 User(**user.model_dump()) 等价于 User(name="Alice", email="a@b.com")
    # 当字段很多时，这种写法比逐个赋值简洁得多
    new_user = User(**user.model_dump())  # 推荐写法 ✅
    # 2. 将新对象添加到会话（相当于 INSERT 语句的准备阶段）
    db.add(new_user)
    # 3. 提交事务，真正执行 INSERT 写入数据库
    await db.commit()
    # 4. 刷新对象，从数据库重新读取（获取自增 id 等数据库生成的字段）
    await db.refresh(new_user)
    return new_user
```

### 9.4 查询数据（Read）

```python
# 查询所有用户
@app.get("/users")
async def get_all_users(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User))
    # scalars(): 将结果从 Row 对象转为 ORM 模型对象
    # all(): 获取所有结果
    return result.scalars().all()

# 根据 ID 查询单个用户（方式一：select + where）
@app.get("/users/{user_id}")
async def get_user_by_id(user_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.id == user_id))
    # scalar_one_or_none(): 从查询结果中提取「恰好一条记录」或返回 None
    # —— 如果结果有 0 条 → 返回 None
    # —— 如果结果有 1 条 → 返回该 ORM 对象
    # —— 如果结果有多条 → 抛出 MultipleResultsFound 异常
    # 适合按唯一字段（如主键、唯一索引）查询单条记录的场景
    # 类似方法对比：
    #   scalar_one()         → 必须恰好 1 条，否则报错（0 条也报错）
    #   scalar_one_or_none() → 0 或 1 条，多条报错
    #   scalars().first()    → 取第一条，不关心有几条
    #   scalars().all()      → 取全部，返回列表
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")
    return user
    
# 根据 ID 查询单个用户（方式二：session.get() 快捷方法 ✅ 推荐）
@app.get("/users/{user_id}")
async def get_user_by_id_v2(user_id: int, db: AsyncSession = Depends(get_db)):
    # db.get(模型类, 主键值) 是 SQLAlchemy 提供的快捷查询方法
    # 它直接按主键查找，比 select + where 更简洁
    # 注意：只能按主键查询，不支持其他条件
    user = await db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")
    return user

# 条件查询示例：按名字模糊搜索
@app.get("/users/search/")
async def search_users(keyword: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(User).where(User.name.like(f"%{keyword}%"))
    )
    return result.scalars().all()
```

### 9.5 更新数据（Update）

```python
# ===== 方式一：select + where（通用写法，支持任意条件） =====
@app.put("/users/{user_id}")
async def update_user(user_id: int, user_data: UserCreate
,db: AsyncSession = Depends(get_db)):
    # 1. 先查询要更新的记录
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")
    # 2. 修改字段值（直接给属性赋值即可）
    user.name = user_data.name
    user.email = user_data.email
    # 3. 提交事务
    await db.commit()
    # 4. 刷新获取最新数据
    await db.refresh(user)
    return user

# ===== 方式二：db.get() 快捷方式（仅限按主键查询） ✅ 推荐 =====
@app.put("/users/{user_id}")
async def update_user_v2(user_id: int, user_data: UserCreate
, db: AsyncSession = Depends(get_db)):
    # 1. 用 db.get() 按主键直接查找，比 select + where 更简洁
    user = await db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")
    # 2. 修改字段值
    user.name = user_data.name
    user.email = user_data.email
    # 3. 提交事务
    await db.commit()
    # 4. 刷新获取最新数据
    await db.refresh(user)
    return user
```

### 9.6 删除数据（Delete）

```python
# ===== 方式一：select + where（通用写法，支持任意条件） =====
@app.delete("/users/{user_id}")
async def delete_user(user_id: int, db: AsyncSession = Depends(get_db)):
    # 1. 先查询要删除的记录
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")
    # 2. 从会话中标记删除（相当于 DELETE 语句的准备阶段）
    await db.delete(user)
    # 3. 提交事务，真正从数据库中删除该记录
    await db.commit()
    return {"message": f"用户 {user_id} 已删除"}

# ===== 方式二：db.get() 快捷方式（仅限按主键查询） ✅ 推荐 =====
@app.delete("/users/{user_id}")
async def delete_user_v2(user_id: int, db: AsyncSession = Depends(get_db)):
    # 1. 用 db.get() 按主键直接查找
    user = await db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")
    # 2. 标记删除
    await db.delete(user)
    # 3. 提交事务
    await db.commit()
    return {"message": f"用户 {user_id} 已删除"}
```

### 9.7 常用查询条件

```python
from sqlalchemy import select, and_, or_, not_

# ===== 1. 比较判断：==, >, <, >=, <= =====
# 等于
select(User).where(User.id == 1)
# 大于
select(User).where(User.age > 18)
# 小于
select(User).where(User.age < 60)
# 大于等于
select(User).where(User.age >= 18)
# 小于等于
select(User).where(User.age <= 60)
# 不等于
select(User).where(User.id != 1)

# ===== 2. 模糊查询：like() =====
# % 是通配符，匹配任意字符
# 包含"张"的名字
select(User).where(User.name.like("%张%"))
# 以"张"开头的名字
select(User).where(User.name.like("张%"))
# 以"张"结尾的名字
select(User).where(User.name.like("%张"))
# ilike(): 不区分大小写的模糊查询（MySQL 默认不区分，但 PostgreSQL 区分）
select(User).where(User.name.ilike("%alice%"))

# ===== 3. 与、或、非查询：&, |, ~ =====
# AND：同时满足多个条件（两种写法等价）
select(User).where(User.age >= 18, User.age <= 60)  # 多个 where 参数默认就是 AND
select(User).where(and_(User.age >= 18, User.age <= 60))  # 显式使用 and_()
select(User).where((User.age >= 18) & (User.age <= 60))  # 使用 & 运算符（注意括号！）

# OR：满足其中任一条件
select(User).where(or_(User.name == "Alice", User.name == "Bob"))
select(User).where((User.name == "Alice") | (User.name == "Bob"))  # 使用 | 运算符

# NOT：取反条件
select(User).where(not_(User.name == "Alice"))
select(User).where(~(User.name == "Alice"))  # 使用 ~ 运算符

# ===== 4. 包含查询：in_() =====
# 查询 id 在给定列表中的用户
select(User).where(User.id.in_([1, 2, 3, 5, 8]))
# 查询名字在给定列表中的用户
select(User).where(User.name.in_(["Alice", "Bob", "Charlie"]))
# NOT IN：排除列表中的值
select(User).where(User.id.not_in([1, 2, 3]))
```

### 9.8 聚合查询（func）

```python
from sqlalchemy import func, select

# 聚合计算的通用格式：func.方法(模型类.属性)

# ===== 1. count：统计行数量 =====
# 统计所有用户数量
result = await db.execute(select(func.count(User.id)))
total = result.scalar()  # 返回一个整数，如 42

# 统计满足条件的用户数量
result = await db.execute(
    select(func.count(User.id)).where(User.age >= 18)
)
adult_count = result.scalar()

# ===== 2. avg：求平均值 =====
result = await db.execute(select(func.avg(User.age)))
avg_age = result.scalar()  # 返回浮点数，如 28.5

# ===== 3. max：求最大值 =====
result = await db.execute(select(func.max(User.age)))
max_age = result.scalar()  # 如 65

# ===== 4. min：求最小值 =====
result = await db.execute(select(func.min(User.age)))
min_age = result.scalar()  # 如 16

# ===== 5. sum：求和 =====
result = await db.execute(select(func.sum(User.age)))
total_age = result.scalar()  # 如 1200

# ===== 实战示例：在路由中使用聚合查询 =====
@app.get("/users/stats")
async def get_user_stats(db: AsyncSession = Depends(get_db)):
    # 一次查询多个聚合值
    result = await db.execute(
        select(
            func.count(User.id).label("total"),     # .label() 给结果起别名
            func.avg(User.age).label("avg_age"),
            func.max(User.age).label("max_age"),
            func.min(User.age).label("min_age"),
        )
    )
    row = result.one()  # 聚合查询只返回一行
    return {
        "total": row.total,
        "avg_age": float(row.avg_age) if row.avg_age else 0,
        "max_age": row.max_age,
        "min_age": row.min_age,
    }
```

### 9.9 分页查询（offset + limit）

```python
from sqlalchemy import select

# 分页查询的通用格式：select().offset(跳过的记录数).limit(返回的记录数)

# ===== 基本用法 =====
# 第1页：跳过 0 条，取 10 条
result = await db.execute(
    select(User).offset(0).limit(10)
)
users = result.scalars().all()

# 第2页：跳过 10 条，取 10 条
result = await db.execute(
    select(User).offset(10).limit(10)
)
users = result.scalars().all()

# 第3页：跳过 20 条，取 10 条
result = await db.execute(
    select(User).offset(20).limit(10)
)
users = result.scalars().all()

# ===== 实战示例：分页接口 =====
@app.get("/users")
async def get_users(
    page: int = Query(1, ge=1, description="页码，从 1 开始"),
    size: int = Query(10, ge=1, le=100, description="每页条数"),
    db: AsyncSession = Depends(get_db),
):
    # 计算 offset：第 N 页需要跳过前 (N-1)*size 条
    offset = (page - 1) * size
    # 查询当前页数据
    result = await db.execute(
        select(User).offset(offset).limit(size)
    )
    users = result.scalars().all()
    # 查询总数（用于前端计算总页数）
    count_result = await db.execute(select(func.count(User.id)))
    total = count_result.scalar()
    return {
        "total": total,
        "page": page,
        "size": size,
        "data": users,
    }
```

<aside>
💡

**分页公式：** `offset = (page - 1) * size`。例如每页 10 条，第 3 页的 offset = (3-1) × 10 = 20，即跳过前 20 条，从第 21 条开始返回。通常还会搭配 `func.count()` 返回总数，方便前端渲染分页组件。

</aside>

<aside>
💡

**聚合函数返回值说明：** `count` 返回整数，`avg` 返回浮点数（可能为 `Decimal` 类型，建议 `float()` 转换），`max` / `min` / `sum` 返回与字段同类型的值。如果表中无数据，除 `count` 返回 0 外，其他返回 `None`。

</aside>

<aside>
💡

**运算符小贴士：** 使用 `&` `|` `~` 时一定要给每个条件加括号，因为 Python 中这些位运算符的优先级高于 `==`，不加括号会报错。推荐新手使用 `and_()` / `or_()` / `not_()` 函数，更安全且可读性更强。

</aside>

<aside>
💡

**CRUD 总结：** 增 → `db.add()` + `commit()`，查 → `db.execute(select())` + `scalars()`，改 → 直接修改属性 + `commit()`，删 → `db.delete()` + `commit()`。所有写操作都需要 `commit()` 才会真正生效。

</aside>

---

## 十、异常处理

### 10.1 抛出异常

```python
from fastapi import HTTPException

@app.get("/users/{user_id}")
def get_user(user_id: int):
    if user_id > 100:
        # raise HTTPException: 主动抛出 HTTP 异常
        # status_code: HTTP 状态码（404 表示资源不存在）
        # detail: 错误描述信息，会返回给客户端
        raise HTTPException(status_code=404, detail="用户不存在")
    return {"user_id": user_id}
```

### 10.2 常用状态码

| **状态码** | **含义** |
| --- | --- |
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求错误 |
| 401 | 未认证 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 422 | 数据校验失败 |
| 500 | 服务器内部错误 |

---

## 十一、项目结构推荐

### 11.1 推荐目录结构

```
project/
├── main.py          # 入口文件
├── routers/         # 路由模块
│   ├── users.py
│   └── items.py
├── models/          # 数据库模型
│   └── user.py
├── schemas/         # Pydantic 模型
│   └── user.py
├── database.py      # 数据库配置
├── dependencies.py  # 公共依赖
└── requirements.txt
```

### 11.2 使用 APIRouter 拆分路由

```python
# routers/users.py
from fastapi import APIRouter

# APIRouter 用于创建子路由模块，方便将路由按功能拆分到不同文件
# prefix="/users": 该模块下所有路由自动加上 /users 前缀
# tags=["用户管理"]: 在 Swagger 文档中将这些接口归类到"用户管理"分组下
router = APIRouter(prefix="/users", tags=["用户管理"])

@router.get("/")  # 实际路径为 /users/（因为 prefix 是 /users）
def get_users():
    return [{"name": "Alice"}]
```

```python
# main.py —— 入口文件
from routers import users  # 导入 users 路由模块

app = FastAPI()
# include_router: 将子路由模块注册到主应用中
# 这样 users.py 中定义的所有路由都会生效
app.include_router(users.router)
```

---

## 十二、常用速查

| **功能** | **关键代码** |
| --- | --- |
| 路径参数 | `/items/{id}`  • 函数参数 `id: int` |
| 查询参数 | 函数参数 `skip: int = 0` |
| 请求体 | `user: UserCreate`（Pydantic 模型） |
| 响应过滤 | `response_model=UserOut` |
| 依赖注入 | `Depends(func)` |
| 抛出异常 | `raise HTTPException(status_code=404)` |
| 自动文档 | `/docs`（Swagger）或 `/redoc` |
| 启动命令 | `uvicorn main:app --reload` |