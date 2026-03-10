---
title: Vue3 知识点总结
date: 2024-01-01
tags:
  - Vue3
  - 前端开发
  - 组合式 API
  - 响应式
categories:
  - 前端
---

# Vue3 知识点总结

## 一、项目结构与配置

### 1.1 基本项目结构

```
vue3-project/
├── public/                 # 静态资源目录
│   └── index.html          # HTML 模板
├── src/
│   ├── assets/             # 资源文件（图片、样式等）
│   ├── components/         # 组件目录
│   ├── views/              # 页面目录
│   ├── router/             # 路由配置
│   │   └── index.js
│   ├── store/              # 状态管理
│   │   └── index.js
│   ├── api/                # API 接口
│   ├── utils/              # 工具函数
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── package.json
└── vite.config.js          # Vite 配置文件
```

### 1.2 main.js 入口配置

```jsx
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

const app = createApp(App)

app.use(router)
app.use(store)

app.mount('#app')
```

### 1.3 vite.config.js 配置

```jsx
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

---

## 二、组合式 API（Composition API）

### 2.1 setup 函数

> **描述：** setup 是 Vue3 中的新特性，是组合式 API 的入口点，在组件创建之前执行，用于定义响应式数据、计算属性、方法等。
> 

```html
<template>
  <div>
    <h1> {{title}} </h1>
    <p>Count:  {{count}} </p>
    <button @click="increment">增加</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 响应式数据
const title = ref('Vue3 示例')
const count = ref(0)

// 方法
const increment = () => {
  count.value++
}
</script>
```

### 2.2 setup 语法糖（推荐）

> **描述：** `<script setup>` 是 setup 函数的语法糖，代码更简洁，无需手动返回变量和方法，自动暴露给模板。
> 

```html
<template>
  <div>
    <h1> {{title}} </h1>
    <p>Count:  {{count}} </p>
    <button @click="increment">增加</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('Vue3 示例')
const count = ref(0)

const increment = () => {
  count.value++
}
</script>
```

---

## 三、响应式 API

### 3.1 ref

> **描述：** 用于创建基本类型的响应式数据，返回一个响应式引用对象，通过 `.value` 访问和修改值。
> 

```jsx
import { ref } from 'vue'

const count = ref(0)
const name = ref('张三')
const isActive = ref(true)

// 访问值
console.log(count.value) // 0

// 修改值
count.value++
name.value = '李四'
```

**属性说明：**

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| value | any | - | 响应式数据的实际值，需要通过 .value 访问或修改 |

### 3.2 reactive

> **描述：** 用于创建对象类型的响应式数据，返回一个响应式代理对象，可以直接访问属性，无需 `.value`。
> 

```jsx
import { reactive } from 'vue'

const state = reactive({
  count: 0,
  name: '张三',
  user: {
    age: 25,
    email: 'test@example.com'
  }
})

// 访问和修改
console.log(state.count) // 0
state.count++
state.user.age = 26
```

### 3.3 computed

> **描述：** 创建计算属性，基于响应式数据进行计算，具有缓存特性，只有依赖的数据变化时才会重新计算。
> 

```jsx
import { ref, computed } from 'vue'

const firstName = ref('张')
const lastName = ref('三')

// 只读计算属性
const fullName = computed(() => {
  return firstName.value + lastName.value
})

// 可写计算属性
const fullName2 = computed({
  get() {
    return firstName.value + lastName.value
  },
  set(value) {
    firstName.value = value.charAt(0)
    lastName.value = value.slice(1)
  }
})
```

### 3.4 watch

> **描述：** 侦听响应式数据的变化，当数据变化时执行回调函数，可以监听单个或多个数据源。
> 

```jsx
import { ref, watch } from 'vue'

const count = ref(0)
const name = ref('张三')

// 监听单个数据源
watch(count, (newValue, oldValue) => {
  console.log(`count 从 ${oldValue} 变为 ${newValue}`)
})

// 监听多个数据源
watch([count, name], ([newCount, newName], [oldCount, oldName]) => {
  console.log('数据发生变化')
})

// 立即执行
watch(count, (newValue) => {
  console.log(newValue)
}, { immediate: true })

//深度监听
const person = ref({
	name:"张三",
	age:13
})

//推荐
watch(()=>person.value.name, (newValue)=>{
	console.log(newValue)
})

//性能损耗不建议
watch(person, (newValue)=>{
	console.log(newValue)
},{deep:true})
```

**配置选项：**

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| immediate | Boolean | false | 是否在侦听器创建时立即执行回调 |
| deep | Boolean | false | 是否深度监听对象内部值的变化 |
| flush | String | 'pre' | 回调的触发时机：'pre'（组件更新前）、'post'（组件更新后）、'sync'（同步） |

### 3.5 watchEffect

> **描述：** 自动追踪回调函数中使用的响应式数据，当这些数据变化时重新执行回调，无需手动指定监听源。
> 

```jsx
import { ref, watchEffect } from 'vue'

const count = ref(0)
const name = ref('张三')

watchEffect(() => {
  console.log(`count: ${count.value}, name: ${name.value}`)
})

// 停止侦听
const stop = watchEffect(() => {
  console.log(count.value)
})

// 调用 stop 停止侦听
stop()
```

---

## 四、生命周期钩子

> **描述：** 组件在不同阶段会触发不同的生命周期钩子函数，在 Composition API 中使用 `onXxx` 形式的函数。
> 

### 4.1 生命周期对照表

| 选项式 API | 组合式 API | 说明 |
| --- | --- | --- |
| beforeCreate | setup() | 组件实例创建之前 |
| created | setup() | 组件实例创建完成 |
| beforeMount | onBeforeMount | 组件挂载到 DOM 之前 |
| mounted | onMounted | 组件挂载到 DOM 之后 |
| beforeUpdate | onBeforeUpdate | 组件更新之前 |
| updated | onUpdated | 组件更新之后 |
| beforeUnmount | onBeforeUnmount | 组件卸载之前 |
| unmounted | onUnmounted | 组件卸载之后 |

### 4.2 使用示例

```html
<script setup>
import { ref, onMounted, onUpdated, onUnmounted } from 'vue'

const count = ref(0)

onMounted(() => {
  console.log('组件已挂载')
  // 可以访问 DOM
  // 可以发起网络请求
})

onUpdated(() => {
  console.log('组件已更新')
})

onUnmounted(() => {
  console.log('组件即将卸载')
  // 清理定时器、取消订阅等
})
</script>
```

---

## 五、模板语法

### 5.1 插值语法

```html
<template>
  <!-- 文本插值 -->
  <p> {{message}} </p>

  <!-- 表达式 -->
  <p> {{count + 1}} </p>
  <p> {{ok ? '是' : '否'}} </p>

  <!-- 调用方法 -->
  <p> {{getMessage()}} </p>

  <!-- HTML 插值 -->
  <div v-html="htmlContent"></div>
</template>
```

### 5.2 指令

#### v-bind（属性绑定）

> **描述：** 动态绑定 HTML 属性，可简写为 `:`
> 

```html
<template>
  <!-- 绑定属性 -->
  <img v-bind:src="imageUrl" />
  <img :src="imageUrl" />

  <!-- 绑定 class -->
  <div :class="{ active: isActive, 'text-danger': hasError }"></div>
  <div :class="[activeClass, errorClass]"></div>

  <!-- 绑定 style -->
  <div :style="{ color: textColor, fontSize: fontSize + 'px' }"></div>
  <div :style="[styleObject1, styleObject2]"></div>
</template>

<script setup>
import { ref } from 'vue'

const imageUrl = ref('https://example.com/image.jpg')
const isActive = ref(true)
const hasError = ref(false)
const textColor = ref('red')
const fontSize = ref(14)
</script>
```

**属性说明：**

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| :class | String / Object / Array | - | 动态绑定 CSS 类名 |
| :style | Object / Array | - | 动态绑定内联样式 |

#### v-on（事件绑定）

> **描述：** 绑定事件监听器，可简写为 `@`
> 

```html
<template>
  <!-- 绑定事件 -->
  <button v-on:click="handleClick">点击</button>
  <button @click="handleClick">点击</button>

  <!-- 传递参数 -->
  <button @click="handleClick('hello')">点击</button>

  <!-- 访问事件对象 -->
  <button @click="handleClick($event)">点击</button>

  <!-- 事件修饰符 -->
  <button @click.stop="handleClick">阻止冒泡</button>
  <button @click.prevent="handleClick">阻止默认行为</button>
  <form @submit.prevent="handleSubmit">提交</form>

  <!-- 按键修饰符 -->
  <input @keyup.enter="handleEnter" />
  <input @keyup.esc="handleEsc" />
</template>

<script setup>
const handleClick = (param) => {
  console.log('点击了按钮', param)
}
</script>
```

**事件修饰符：**

| 修饰符 | 说明 |
| --- | --- |
| .stop | 阻止事件冒泡 |
| .prevent | 阻止默认行为 |
| .capture | 使用事件捕获模式 |
| .self | 只当事件在该元素本身触发时触发回调 |
| .once | 事件只触发一次 |
| .passive | 提升移动端性能，告诉浏览器不会阻止默认行为 |

#### v-if / v-else-if / v-else

> **描述：** 条件性地渲染元素，条件为 false 时元素不会被渲染到 DOM 中。
> 

```html
<template>
  <div v-if="type === 'A'">A</div>
  <div v-else-if="type === 'B'">B</div>
  <div v-else>其他</div>
</template>
```

#### v-show

> **描述：** 根据条件切换元素的显示和隐藏，通过 CSS `display` 属性控制，元素始终会被渲染。
> 

```html
<template>
  <div v-show="isVisible">显示的内容</div>
</template>
```

```html
实际代码不会消失 通过style = "display: none;"来控制
```

**v-if vs v-show：**

| 指令 | 渲染方式 | 切换开销 | 使用场景 |
| --- | --- | --- | --- |
| v-if | 条件为 false 时不渲染 | 高 | 条件很少改变的情况 |
| v-show | 始终渲染，通过 display 控制 | 低 | 需要频繁切换的情况 |

#### v-for

> **描述：** 基于数据源循环渲染元素，必须使用 `key` 属性来标识每个元素的唯一性。
> 

```html
<template>
  <!-- 遍历数组 -->
  <ul>
    <li v-for="item in list" :key="item.id">
       {{item.name}} 
    </li>
  </ul>

  <!-- 带索引 -->
  <ul>
    <li v-for="(item, index) in list" :key="item.id">
       {{index}}  -  {{item.name}}
    </li>
  </ul>

  <!-- 遍历对象 -->
  <ul>
    <li v-for="(value, key, index) in user" :key="key">
       {{key}} :  {{value}} 
    </li>
  </ul>

  <!-- 遍历数字 -->
  <span v-for="n in 10" :key="n"> {{n}} </span>
</template>

<script setup>
import { ref } from 'vue'

const list = ref([
  { id: 1, name: '项目1' },
  { id: 2, name: '项目2' },
  { id: 3, name: '项目3' }
])

const user = ref({
  name: '张三',
  age: 25,
  email: 'test@example.com'
})
</script>
```

**属性说明：**

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| key | String / Number | - | 必填，用于标识每个节点的唯一性，帮助 Vue 追踪元素，提高渲染性能 |

#### v-model

> **描述：** 在表单元素上创建双向数据绑定，自动同步输入值和数据状态。
> 

```html
<template>
  <!-- 文本输入 -->
  <input v-model="text" type="text" />

  <!-- 多行文本 -->
  <textarea v-model="message"></textarea>

  <!-- 复选框 -->
  <input v-model="checked" type="checkbox" />

  <!-- 多个复选框 -->
  <input v-model="checkedNames" type="checkbox" value="张三" />
  <input v-model="checkedNames" type="checkbox" value="李四" />

  <!-- 单选框 -->
  <input v-model="picked" type="radio" value="选项1" />
  <input v-model="picked" type="radio" value="选项2" />

  <!-- 下拉选择 -->
  <select v-model="selected">
    <option value="A">选项 A</option>
    <option value="B">选项 B</option>
  </select>
</template>

<script setup>
import { ref } from 'vue'

const text = ref('')
const message = ref('')
const checked = ref(false)
const checkedNames = ref([])
const picked = ref('')
const selected = ref('')
</script>
```

**修饰符：**

| 修饰符 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| .lazy | - | - | 将 input 事件改为 change 事件触发，在失去焦点时更新数据 |
| .number | - | - | 自动将输入值转换为数字类型 |
| .trim | - | - | 自动过滤输入的首尾空白字符 |

```html
<input v-model.lazy="text" />
<input v-model.number="age" type="number" />
<input v-model.trim="message" />
```

---

## 六、组件

### 6.1 组件定义

> **描述：** 组件是可复用的 Vue 实例，封装了 HTML、CSS 和 JavaScript，便于代码复用和维护。
> 

**单文件组件（.vue）：**

```html
<!-- MyComponent.vue -->
<template>
  <div class="my-component">
    <h3> {{title}} </h3>
    <p> {{content}} </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('组件标题')
const content = ref('组件内容')
</script>

<style scoped>
.my-component {
  padding: 20px;
  border: 1px solid #ccc;
}
</style>
```

### 6.2 组件注册

#### 全局注册

> **描述：** 在应用的任何地方都可以使用，适用于常用的基础组件。
> 

```jsx
// main.js
import { createApp } from 'vue'
import App from './App.vue'
import MyComponent from './components/MyComponent.vue'

const app = createApp(App)

app.component('MyComponent', MyComponent)

app.mount('#app')
```

#### 局部注册

> **描述：** 只在当前组件中可用，使用 `<script setup>` 时自动注册。
> 

```html
<template>
  <MyComponent />
</template>

<script setup>
import MyComponent from './components/MyComponent.vue'
</script>
```

### 6.3 Props（父传子）

> **描述：** Props 是父组件向子组件传递数据的方式，子组件通过 props 选项声明接收的属性。
> 

**子组件：**

```html
<!-- ChildComponent.vue -->
<template>
  <div>
    <h3> {{title}} </h3>
    <p>数量:  {{count}} </p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
    default: '默认标题'
  },
  count: {
    type: Number,
    default: 0
  },
  user: {
    type: Object,
    default: () => ({})
  }
})
</script>
```

**父组件：**

```html
<template>
  <ChildComponent title="传递的标题" :count="10" :user="userInfo" />
</template>

<script setup>
import { ref } from 'vue'
import ChildComponent from './ChildComponent.vue'

const userInfo = ref({ name: '张三', age: 25 })
</script>
```

**Props 配置选项：**

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| type | Function | - | 数据类型：String、Number、Boolean、Array、Object、Date、Function、Symbol |
| required | Boolean | false | 是否必填 |
| default | any | - | 默认值，对象或数组必须使用工厂函数返回 |
| validator | Function | - | 自定义验证函数，返回 true / false |

### 6.4 Emits（子传父）

> **描述：** 子组件通过触发自定义事件向父组件传递数据。
> 

**子组件：**

```html
<!-- ChildComponent.vue -->
<template>
  <button @click="handleClick">点击触发事件</button>
</template>

<script setup>
import { defineEmits } from 'vue'

const emit = defineEmits(['update', 'delete'])

const handleClick = () => {
  emit('update', { id: 1, name: '数据' })
}
</script>
```

**父组件：**

```html
<template>
  <ChildComponent @update="handleUpdate" @delete="handleDelete" />
</template>

<script setup>
import ChildComponent from './ChildComponent.vue'

const handleUpdate = (data) => {
  console.log('接收到数据:', data)
}

const handleDelete = () => {
  console.log('删除事件')
}
</script>
```

### 6.5 插槽（Slots）

> **描述：** 插槽允许父组件向子组件传递模板内容，实现内容分发。
> 

#### 默认插槽

**子组件：**

```html
<!-- Card.vue -->
<template>
  <div class="card">
    <slot>默认内容</slot>
  </div>
</template>
```

**父组件：**

```html
<template>
  <Card>
    <p>这是插槽内容</p>
  </Card>
</template>
```

#### 具名插槽

> **描述：** 可以定义多个插槽，通过名称区分。
> 

**子组件：**

```html
<!-- Layout.vue -->
<template>
  <div class="layout">
    <header>
      <slot name="header"></slot>
    </header>
    <main>
      <slot></slot>
    </main>
    <footer>
      <slot name="footer"></slot>
    </footer>
  </div>
</template>
```

**父组件：**

```html
<template>
  <Layout>
    <template #header>
      <h1>页面标题</h1>
    </template>

    <p>主要内容</p>

    <template #footer>
      <p>页脚信息</p>
    </template>
  </Layout>
</template>
```

#### 作用域插槽

> **描述：** 子组件可以向插槽传递数据，父组件可以访问这些数据。
> 

**子组件：**

```html
<!-- List.vue -->
<template>
  <ul>
    <li v-for="item in items" :key="item.id">
      <slot :item="item" :index="item.id"></slot>
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'

const items = ref([
  { id: 1, name: '项目1' },
  { id: 2, name: '项目2' }
])
</script>
```

**父组件：**

```html
<template>
  <List>
    <template #default="{ item, index }">
      <span> {{index}} :  {{item.name}} </span>
    </template>
  </List>
</template>
```

### 6.6 Provide / Inject（依赖注入）

> **描述：** 跨层级组件通信，祖先组件提供数据，后代组件注入使用，无需逐层传递 props。
> 

**祖先组件：**

```jsx
<script setup>
import { provide, ref } from 'vue'

const theme = ref('dark')
const updateTheme = (newTheme) => {
  theme.value = newTheme
}

provide('theme', theme)
provide('updateTheme', updateTheme)
</script>
```

**后代组件：**

```jsx
<script setup>
import { inject } from 'vue'

const theme = inject('theme')
const updateTheme = inject('updateTheme')

const changeTheme = () => {
  updateTheme('light')
}
</script>
```

---

## 七、组合式函数（Composables）

> **描述：** 将可复用的逻辑封装成函数，在多个组件中共享，类似于 React Hooks。
> 

### 7.1 自定义 Hook 示例

**useCounter.js：**

```jsx
import { ref } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)

  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  const reset = () => {
    count.value = initialValue
  }

  return {
    count,
    increment,
    decrement,
    reset
  }
}
```

**使用：**

```html
<template>
  <div>
    <p>Count:  {{count}} </p>
    <button @click="increment">+1</button>
    <button @click="decrement">-1</button>
    <button @click="reset">重置</button>
  </div>
</template>

<script setup>
import { useCounter } from '@/composables/useCounter'

const { count, increment, decrement, reset } = useCounter(10)
</script>
```

### 7.2 useMouse 示例

> **描述：** 追踪鼠标位置的组合式函数。
> 

```jsx
// useMouse.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  const update = (event) => {
    x.value = event.pageX
    y.value = event.pageY
  }

  onMounted(() => {
    window.addEventListener('mousemove', update)
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', update)
  })

  return { x, y }
}
```

### 7.3 useFetch 示例

> **描述：** 封装网络请求逻辑的组合式函数。
> 

```jsx
// useFetch.js
import { ref } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(false)

  const fetchData = async () => {
    loading.value = true
    try {
      const response = await fetch(url)
      data.value = await response.json()
    } catch (err) {
      error.value = err
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    error,
    loading,
    fetchData
  }
}
```

---

## 八、路由（Vue Router）

### 8.1 安装与配置

```bash
npm install vue-router@4
```

**router/index.js：**

```jsx
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/About.vue') // 懒加载
  },
  {
    path: '/user/:id',
    name: 'User',
    component: () => import('@/views/User.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
```

### 8.2 路由导航

> **描述：** 使用 `<router-link>` 组件或编程式导航进行页面跳转。
> 

```html
<template>
  <!-- 声明式导航 -->
  <router-link to="/">首页</router-link>
  <router-link to="/about">关于</router-link>
  <router-link :to="{ name: 'User', params: { id: 123 } }">用户</router-link>

  <!-- 路由出口 -->
  <router-view />

  <!-- 编程式导航 -->
  <button @click="goToAbout">跳转到关于</button>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToAbout = () => {
  router.push('/about')
  // router.push({ name: 'About' })
  // router.push({ path: '/about', query: { id: 1 } })
  // router.replace('/about')  // 替换当前路由
  // router.go(-1)             // 后退
}
</script>
```

**路由方法：**

| 方法 | 说明 |
| --- | --- |
| push | 导航到不同的位置，会向 history 添加新记录 |
| replace | 导航到不同的位置，替换当前的 history 记录 |
| go | 在历史记录中前进或后退，参数为整数 |
| back | 后退一步 |
| forward | 前进一步 |

### 8.3 获取路由信息

> **描述：** 使用 `useRoute` 获取当前路由信息，如路径、参数、查询等。
> 

```jsx
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

// 获取路由参数
console.log(route.params.id)

// 获取查询参数
console.log(route.query.name)

// 获取路径
console.log(route.path)
</script>
```

### 8.4 路由守卫

> **描述：** 在路由跳转前后执行特定逻辑，如权限验证、页面标题设置等。
> 

```jsx
// 全局前置守卫
router.beforeEach((to, from, next) => {
  console.log('导航到:', to.path)

  // 权限验证
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next('/login')
  } else {
    next()
  }
})

// 全局后置守卫
router.afterEach((to, from) => {
  document.title = to.meta.title || '默认标题'
})
```

**守卫类型：**

| 守卫类型 | 说明 |
| --- | --- |
| beforeEach | 全局前置守卫，在每次导航前执行 |
| afterEach | 全局后置守卫，在每次导航后执行 |
| beforeEnter | 路由独享守卫，在路由配置中定义 |
| beforeRouteEnter | 组件内守卫，在进入组件前调用 |
| beforeRouteUpdate | 组件内守卫，在路由参数变化时调用 |
| beforeRouteLeave | 组件内守卫，在离开组件前调用 |

---

## 九、状态管理（Pinia）

> **描述：** Pinia 是 Vue3 官方推荐的状态管理库，比 Vuex 更轻量和简洁。
> 

### 9.1 安装与配置

```bash
npm install pinia
```

**main.js：**

```jsx
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
```

### 9.2 定义 Store

> **描述：** Store 是存储全局状态的容器，包含状态、计算属性和方法。
> 

**stores/counter.js：**

```jsx
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  // 状态
  const count = ref(0)
  const name = ref('张三')

  // 计算属性
  const doubleCount = computed(() => count.value * 2)

  // 方法
  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  const setName = (newName) => {
    name.value = newName
  }

  return {
    count,
    name,
    doubleCount,
    increment,
    decrement,
    setName
  }
})
```

### 9.3 使用 Store

```html
<template>
  <div>
    <p>Count:  {{counter.count}} </p>
    <p>Double:  {{counter.doubleCount}} </p>
    <p>Name:  {{counter.name}} </p>
    <button @click="counter.increment">+1</button>
    <button @click="counter.decrement">-1</button>
  </div>
</template>

<script setup>
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
</script>
```

### 9.4 Store 持久化

> **描述：** 使用插件实现状态持久化到 localStorage。
> 

```bash
npm install pinia-plugin-persistedstate
```

```jsx
// main.js
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// store 配置
export const useCounterStore = defineStore('counter', () => {
  // ...
}, {
  persist: true // 启用持久化
})
```

---

## 十、网络请求

### 10.1 Axios 封装

> **描述：** 封装 Axios 实例，统一处理请求和响应。
> 

**utils/request.js：**

```jsx
import axios from 'axios'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 添加 token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response?.status === 401) {
      // 未授权，跳转登录
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default request
```

### 10.2 API 模块化

**api/user.js：**

```jsx
import request from '@/utils/request'

// 获取用户列表
export const getUserList = (params) => {
  return request({
    url: '/api/users',
    method: 'GET',
    params
  })
}

// 获取用户详情
export const getUserDetail = (id) => {
  return request({
    url: `/api/users/${id}`,
    method: 'GET'
  })
}

// 创建用户
export const createUser = (data) => {
  return request({
    url: '/api/users',
    method: 'POST',
    data
  })
}

// 更新用户
export const updateUser = (id, data) => {
  return request({
    url: `/api/users/${id}`,
    method: 'PUT',
    data
  })
}

// 删除用户
export const deleteUser = (id) => {
  return request({
    url: `/api/users/${id}`,
    method: 'DELETE'
  })
}
```

### 10.3 使用示例

```html
<template>
  <div>
    <div v-if="loading">加载中...</div>
    <ul v-else>
      <li v-for="user in users" :key="user.id">
         {{user.name}} 
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserList } from '@/api/user'

const users = ref([])
const loading = ref(false)

const fetchUsers = async () => {
  loading.value = true
  try {
    const data = await getUserList({ page: 1, size: 10 })
    users.value = data.list
  } catch (error) {
    console.error('获取用户列表失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchUsers()
})
</script>
```

---

## 十一、常用内置组件

### 11.1 Teleport

> **描述：** 将组件的内容渲染到 DOM 的其他位置，常用于模态框、通知等场景。
> 

```html
<template>
  <button @click="open = true">打开模态框</button>

  <Teleport to="body">
    <div v-if="open" class="modal">
      <p>这是一个模态框</p>
      <button @click="open = false">关闭</button>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>
```

**属性说明：**

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| to | String | - | 目标 DOM 选择器，如 'body'、'#app'、'.container' |
| disabled | Boolean | false | 是否禁用 teleport，为 true 时在原位置渲染 |

### 11.2 Transition

> **描述：** 为单个元素或组件添加进入/离开过渡效果。
> 

```html
<template>
  <button @click="show = !show">切换</button>

  <Transition name="fade">
    <p v-if="show">Hello Vue3</p>
  </Transition>
</template>

<script setup>
import { ref } from 'vue'

const show = ref(true)
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
```

**属性说明：**

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| name | String | 'v' | 过渡类名前缀 |
| mode | String | - | 过渡模式：'in-out'（新元素先进入，旧元素后离开）、'out-in'（旧元素先离开，新元素后进入） |
| appear | Boolean | false | 是否在初始渲染时应用过渡 |

### 11.3 TransitionGroup

> **描述：** 为列表中的多个元素添加过渡效果。
> 

```html
<template>
  <button @click="addItem">添加</button>

  <TransitionGroup name="list" tag="ul">
    <li v-for="item in items" :key="item.id">
       {{item.text}} 
    </li>
  </TransitionGroup>
</template>

<script setup>
import { ref } from 'vue'

const items = ref([
  { id: 1, text: '项目1' },
  { id: 2, text: '项目2' }
])

let nextId = 3
const addItem = () => {
  items.value.push({ id: nextId++, text: `项目${nextId - 1}` })
}
</script>

<style>
.list-enter-active,
.list-leave-active {
  transition: all 0.5s;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
```

### 11.4 KeepAlive

> **描述：** 缓存组件实例，避免重复渲染，保留组件状态。
> 

```html
<template>
  <KeepAlive :include="['ComponentA', 'ComponentB']" :max="10">
    <component :is="currentComponent"></component>
  </KeepAlive>
</template>

<script setup>
import { ref } from 'vue'
import ComponentA from './ComponentA.vue'
import ComponentB from './ComponentB.vue'

const currentComponent = ref(ComponentA)
</script>
```

**属性说明：**

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| include | String / RegExp / Array | - | 只有名称匹配的组件会被缓存 |
| exclude | String / RegExp / Array | - | 名称匹配的组件不会被缓存 |
| max | Number | - | 最多缓存多少组件实例，超出时最久未使用的实例会被销毁 |

### 11.5 Suspense

> **描述：** 处理异步组件的加载状态，显示加载中的内容。
> 

```html
<template>
  <Suspense>
    <template #default>
      <AsyncComponent />
    </template>
    <template #fallback>
      <div>加载中...</div>
    </template>
  </Suspense>
</template>

<script setup>
import { defineAsyncComponent } from 'vue'

const AsyncComponent = defineAsyncComponent(() =>
  import('./AsyncComponent.vue')
)
</script>
```

---

## 十二、性能优化

### 12.1 v-memo

> **描述：** 缓存模板的一部分，只在依赖项变化时重新渲染，减少不必要的更新。
> 

```html
<template>
  <div v-for="item in list" :key="item.id" v-memo="[item.id, item.name]">
    <p> {{item.name}} </p>
    <p> {{item.description}} </p>
  </div>
</template>
```

### 12.2 shallowRef / shallowReactive

> **描述：** 创建浅层响应式数据，只跟踪根级别的属性变化，提高大数据场景的性能。
> 

```jsx
import { shallowRef, shallowReactive } from 'vue'

// 只有 .value 的变化会被追踪
const state = shallowRef({ count: 0 })

// 只有根级别属性的变化会被追踪
const obj = shallowReactive({
  foo: { bar: 1 }
})
```

### 12.3 虚拟滚动

> **描述：** 只渲染可视区域内的列表项，适用于大列表场景。
> 

```bash
npm install vue-virtual-scroller
```

```html
<template>
  <RecycleScroller
    :items="items"
    :item-size="50"
    key-field="id"
    v-slot="{ item }"
  >
    <div class="item"> {{item.name}} </div>
  </RecycleScroller>
</template>

<script setup>
import { RecycleScroller } from 'vue-virtual-scroller'
import 'vue-virtual-scroller/dist/vue-virtual-scroller.css'

const items = ref(Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: `Item ${i}`
})))
</script>
```

### 12.4 组件懒加载

> **描述：** 按需加载组件，减少初始加载体积。
> 

```jsx
import { defineAsyncComponent } from 'vue'

const AsyncComponent = defineAsyncComponent(() =>
  import('./components/HeavyComponent.vue')
)
```

---

## 十三、工具函数

### 13.1 防抖（Debounce）

> **描述：** 延迟执行函数，在指定时间内多次触发只执行最后一次。
> 

```jsx
// utils/debounce.js
export function debounce(fn, delay = 300) {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}
```

**使用：**

```html
<template>
  <input @input="handleInput" />
</template>

<script setup>
import { debounce } from '@/utils/debounce'

const search = (value) => {
  console.log('搜索:', value)
}

const handleInput = debounce((e) => {
  search(e.target.value)
}, 500)
</script>
```

### 13.2 节流（Throttle）

> **描述：** 限制函数执行频率，在指定时间内只执行一次。
> 

```jsx
// utils/throttle.js
export function throttle(fn, delay = 300) {
  let lastTime = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      fn.apply(this, args)
      lastTime = now
    }
  }
}
```

### 13.3 深拷贝

> **描述：** 创建对象的完整副本，包括嵌套对象。
> 

```jsx
// utils/deepClone.js
export function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj

  if (obj instanceof Date) return new Date(obj)
  if (obj instanceof RegExp) return new RegExp(obj)

  const clone = Array.isArray(obj) ? [] : {}

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key])
    }
  }

  return clone
}
```

### 13.4 格式化时间

> **描述：** 将时间戳或日期对象格式化为指定格式的字符串。
> 

```jsx
// utils/formatTime.js
export function formatTime(date, format = 'YYYY-MM-DD HH:mm:ss') {
  if (!(date instanceof Date)) {
    date = new Date(date)
  }

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}
```

---

## 十四、常用第三方库

### 14.1 UI 组件库

| 库名 | 说明 | 官网 |
| --- | --- | --- |
| Element Plus | 基于 Vue3 的桌面端组件库 | [element-plus.org](http://element-plus.org) |
| Ant Design Vue | Ant Design 的 Vue 实现 | [antdv.com](http://antdv.com) |
| Naive UI | 完整的 Vue3 组件库，TypeScript 友好 | [naiveui.com](http://naiveui.com) |
| Vant | 轻量级移动端组件库 | [vant-ui.github.io](http://vant-ui.github.io) |
| Vuetify | Material Design 组件框架 | [vuetifyjs.com](http://vuetifyjs.com) |

### 14.2 工具库

| 库名 | 说明 |
| --- | --- |
| VueUse | Vue3 组合式函数集合 |
| Day.js | 轻量级日期处理库 |
| Lodash | 实用工具函数库 |
| Axios | HTTP 客户端 |
| ECharts | 数据可视化图表库 |

---

## 十五、TypeScript 支持

### 15.1 基础配置

**tsconfig.json：**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "jsx": "preserve",
    "sourceMap": true,
    "resolveJsonModule": true,
    "esModuleInterop": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.tsx", "src/**/*.vue"]
}
```

### 15.2 组件 TypeScript 写法

```html
<template>
  <div>
    <p> {{message}} </p>
    <button @click="handleClick">点击</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface User {
  id: number
  name: string
  email: string
}

const message = ref<string>('Hello TypeScript')
const user = ref<User>({
  id: 1,
  name: '张三',
  email: 'test@example.com'
})

const handleClick = (): void => {
  console.log('点击了按钮')
}
</script>
```

### 15.3 Props 类型定义

```html
<script setup lang="ts">
interface Props {
  title: string
  count?: number
  user: {
    name: string
    age: number
  }
}

const props = withDefaults(defineProps<Props>(), {
  count: 0
})

const emit = defineEmits<{
  update: [value: number]
  delete: [id: string]
}>()
</script>
```