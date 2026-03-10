---
title: JavaScript （ES5/ES6+）
date: 2026-03-10
tags:
  - JavaScript
  - ES5
  - ES6
  - 前端开发
categories:
  - 前端
---

# JavaScript （ES5/ES6+）

# 1. 基础与语法（ES5）

## 1.1 变量、类型与运算

- **基本类型**：`undefined`、`null`、`boolean`、`number`、`string`。
- **引用类型**：`Object`、`Array`、`Function`、`Date`、`RegExp`。
- **typeof：判断基本类型（注意历史坑）**

```jsx
typeof 123; // "number"
typeof "hi"; // "string"
typeof undefined; // "undefined"
typeof null; // "object"  <-- 历史遗留
```

- **instanceof：判断原型链上是否出现构造函数的 prototype**

```jsx
[] instanceof Array; // true
[] instanceof Object; // true
function Foo() {}
new Foo() instanceof Foo; // true
```

- **Object.prototype.toString：精确类型标签**

```jsx
Object.prototype.toString.call([]); // "[object Array]"
Object.prototype.toString.call(null); // "[object Null]"
Object.prototype.toString.call(() => {}); // "[object Function]"
```

- **== vs ===：是否触发隐式类型转换**
    - `===` 更推荐，规则更直观。

```jsx
0 == false;  // true
0 === false; // false
null == undefined; // true
null === undefined; // false
```

- **NaN：非数字，但属于 number 类型**

```jsx
NaN === NaN; // false
isNaN("123"); // false（"123" 会先转数字）
Number.isNaN("123"); // false（不会隐式转换）
Number.isNaN(NaN); // true
```

- **浮点误差：二进制无法精确表示部分小数**

```jsx
0.1 + 0.2; // 0.30000000000000004

function almostEqual(a, b) {
	return Math.abs(a - b) < Number.EPSILON;
}

almostEqual(0.1 + 0.2, 0.3); // true
```

## 1.2 作用域、执行上下文与闭包

- **作用域（ES5）**：只有 *函数作用域* 与 *全局作用域*（没有块级作用域）。
- **提升（Hoisting）：声明提升，赋值不提升**

```jsx
console.log(a); // undefined
var a = 1;

// 等价理解：
// var a;
// console.log(a);
// a = 1;
```

- **闭包：函数 + 创建时绑定的外层变量环境**
    - 用途：封装私有变量、保持状态。

```jsx
function createCounter() {
	var count = 0;
	return function () {
		count++;
		return count;
	};
}

var counter = createCounter();
counter(); // 1
counter(); // 2
```

## 1.3 this 绑定规则（ES5 重点）

- **默认绑定：普通函数调用的 this**

```jsx
function f() { return this; }

f(); // 非严格模式：window；严格模式：undefined
```

- **隐式绑定：作为对象的方法调用**

```jsx
var obj = {
	x: 1,
	getX: function () { return this.x; },
};

obj.getX(); // 1
```

- **显式绑定：call/apply/bind 指定 this**

```jsx
function greet(a, b) {
	return this.name + " " + a + " " + b;
}

var ctx = { name: "Ricker" };

greet.call(ctx, "hello", "! ");
// "Ricker hello ! "

greet.apply(ctx, ["hi", "!"]);
// "Ricker hi !"

var bound = greet.bind(ctx, "hey");
bound("!!!");
// "Ricker hey !!!"
```

- **new 绑定：构造调用创建新对象**

```jsx
function Person(name) {
	this.name = name;
}

var p = new Person("A");
p.name; // "A"
```

- **常见坑：方法当回调传递会丢 this**

```jsx
var obj = {
	x: 1,
	getX: function () { return this.x; },
};

var fn = obj.getX;
fn(); // undefined（或 window.x）

var fixed = obj.getX.bind(obj);
fixed(); // 1
```

## 1.4 原型与继承（ES5 重点）

### 1.4.1 prototype / **proto** / [[Prototype]] 到底是什么（重点）

> 你可以把它理解为：**“实例找不到属性/方法时，去哪里继续找”** 的一套规则。
> 

**先分清 3 个概念（最容易混）**

1) **`Foo.prototype`（函数的 prototype 属性）**

- 只有“函数”才有（class 本质也是函数）。
- `Foo.prototype` 指向一个对象：用来存放 **所有实例共享的方法/属性**。

2) **`obj.__proto__`（非标准但很常用的访问方式）**

- 它指向对象的内部原型（也就是下面的 `[[Prototype]]`）。
- 现在更推荐用标准 API：`Object.getPrototypeOf(obj)`。

3) **`obj.[[Prototype]]`（对象的内部原型）**

- 这是规范里的“内部槽位”，不能直接写出来访问。
- 当你访问 `obj.x` 时，如果 `obj` 自己没有 `x`，就会沿着 `[[Prototype]]` 往上找（这条链就叫原型链）。

**它们之间的关系（最核心的一句话）**

- 当你 `new Foo()` 时：新对象的 `[[Prototype]]` 会被设置为 `Foo.prototype`。

```jsx
function Foo() {}
Foo.prototype.say = function () { return "hi"; };

const f = new Foo();

// 实例为什么能调用 say？
// 因为：f 自己没有 say -> 去 f.[[Prototype]]（也就是 Foo.prototype）上找
f.say(); // "hi"

// new 的关键链接：实例原型 === 构造函数的 prototype
Object.getPrototypeOf(f) === Foo.prototype; // true

//（了解）老写法：f.__proto__ === Foo.prototype
```

**为什么要用 prototype（价值）**

- **省内存**：方法只存一份在 `Foo.prototype` 上，所有实例共享。
- **实现继承**：通过“原型链”复用父类/父构造函数的方法。

**class 和 prototype 的关系**

- class 写的实例方法，本质也是放到 `ClassName.prototype` 上。

```jsx
class A {
	say() { return "hi"; }
}

typeof A; // "function"
A.prototype.say(); // "hi"
```

---

- **原型链：对象通过 [[Prototype]] 指向原型对象**

```jsx
function Foo() {}
Foo.prototype.say = function () { return "hi"; };

var f = new Foo();
f.say(); // "hi"

// 原型链关系
Object.getPrototypeOf(f) === Foo.prototype; // true
```

- **寄生组合继承（更推荐的 ES5 继承写法）**

```jsx
function Parent(name) {
	this.name = name;
}
Parent.prototype.getName = function () { return this.name; };

function Child(name, age) {
	Parent.call(this, name); // 继承属性
	this.age = age;
}

Child.prototype = Object.create(Parent.prototype); // 继承方法
Child.prototype.constructor = Child;

Child.prototype.getAge = function () { return this.age; };

var c = new Child("A", 18);
c.getName(); // "A"
c.getAge(); // 18
```

## 1.5 对象与属性描述符

- **defineProperty：精细控制属性行为（可写/可枚举/可配置）**

```jsx
var obj = {};
Object.defineProperty(obj, "x", {
	value: 1,
	writable: false,
	enumerable: true,
	configurable: false,
});

obj.x = 2;
obj.x; // 1（严格模式下会抛错）
```

- **访问器属性：用 get/set 拦截读写**

```jsx
var obj = {
	_x: 0,
	get x() { return this._x; },
	set x(v) { this._x = v; },
};

obj.x = 10;
obj.x; // 10
```

- **遍历/枚举：keys vs for...in**
    - `Object.keys`：只取自身可枚举。
    - `for...in`：会遍历原型链上的可枚举属性，通常需要 `hasOwnProperty` 过滤。

```jsx
var base = { a: 1 };
var obj = Object.create(base);
obj.b = 2;

Object.keys(obj); // ["b"]

for (var k in obj) {
	if (obj.hasOwnProperty(k)) {
		// 只处理自身属性
	}
}
```

## 1.6 数组常用方法

> 说明：数组部分下面分为“变更原数组（mutating）”和“返回新数组（non-mutating）”。写业务时，**先确认是否要修改原数组**。
> 

### 1.6.1 变更类（会修改原数组）

- **push：末尾追加，返回新长度**

```jsx
var arr = [1, 2];
arr.push(3);
arr; // [1,2,3]
```

- **pop：移除末尾元素，返回被移除的元素**

```jsx
var arr = [1, 2, 3];
arr.pop(); // 3
arr; // [1,2]
```

- **shift：移除头部元素，返回被移除的元素**

```jsx
var arr = [1, 2, 3];
arr.shift(); // 1
arr; // [2,3]
```

- **unshift：头部追加，返回新长度**

```jsx
var arr = [2, 3];
arr.unshift(1);
arr; // [1,2,3]
```

- **splice：删除/插入/替换（万能刀）**
    - `splice(start, deleteCount, ...items)`
    - 返回：被删除的元素数组。

```jsx
var arr = [1, 2, 3, 4];
arr.splice(1, 2); // 删除从索引1开始的2个元素 => [2,3]
arr; // [1,4]

arr.splice(1, 0, 2, 3); // 插入
arr; // [1,2,3,4]
```

- **sort：排序（默认按字符串升序排序）**

```jsx
var arr = [10, 2, 1];
arr.sort();
arr; // [1,10,2]（按字符串）

// arr.sort(function (a, b) { return a - b; });
arr.sort((a, b) => a - b);
arr; // [1,2,10]
```

- **reverse：反转数组顺序**

```jsx
var arr = [1, 2, 3];
arr.reverse();
arr; // [3,2,1]
```

### 1.6.2 非变更类（返回新值/新数组）

- **slice：浅拷贝子数组（不包含 end）**

```jsx
var arr = [1, 2, 3, 4];
arr.slice(1, 3); // [2,3]
arr; // [1,2,3,4]
```

- **concat：合并数组，返回新数组**

```jsx
var a = [1, 2];
var b = [3, 4];
a.concat(b); // [1,2,3,4]
```

- **join：用分隔符拼接为字符串**

```jsx
["a", "b", "c"].join("-"); // "a-b-c"
```

### 1.6.3 遍历类（ES5 引入）

- **forEach：遍历执行，不返回新数组**

```jsx
var sum = 0;
[1, 2, 3].forEach(function (n) {
	sum += n;
});
sum; // 6
```

- **map：映射，返回新数组**

```jsx
[1, 2, 3].map(function (n) {
	return n * 2;
});
// [2,4,6]
```

- **filter：过滤，返回满足条件的新数组**

```jsx
[1, 2, 3, 4].filter(function (n) {
	return n % 2 === 0;
});
// [2,4]
```

- **reduce：归并（累积），可做求和/统计/分组**

```jsx
[1, 2, 3].reduce(function (acc, cur) {
	return acc + cur;
}, 0);
// 6
```

- **some：是否“至少一个”满足条件（返回 boolean）**

```jsx
[1, 2, 3].some(function (n) { return n > 2; }); // true
```

- **every：是否“全部”满足条件（返回 boolean）**

```jsx
[1, 2, 3].every(function (n) { return n > 0; }); // true
```

## 1.7 字符串常用方法

- **charAt：取指定下标字符（老 API，推荐用索引访问或 at）**

```jsx
const s = "hello";
s.charAt(1); // "e"

s[1]; // "e"
```

- **concat：拼接字符串（更常用 + 或模板字符串）**

```jsx
"a".concat("b", "c"); // "abc"
```

- **slice：截取子串（推荐，支持负数）**

```jsx
"abcdef".slice(1, 4); // "bcd"
"abcdef".slice(-2); // "ef"
```

- **substring：截取子串（不支持负数，参数会被交换）**

```jsx
"abcdef".substring(1, 4); // "bcd"
"abcdef".substring(4, 1); // "bcd"（会交换）
```

- **substr：截取子串（已废弃，不建议新代码使用）**

```jsx
"abcdef".substr(1, 3); // "bcd"
```

- **indexOf / lastIndexOf：查找位置（找不到返回 -1）**

```jsx
"abca".indexOf("a"); // 0
"abca".lastIndexOf("a"); // 3
```

- **trim：去首尾空白（常用）**

```jsx
"  hi \n".trim(); // "hi"
```

- **split：按分隔符拆分为数组**

```jsx
"a,b,c".split(","); // ["a","b","c"]
"a--b--c".split("--"); // ["a","b","c"]
```

- **replace：替换（只替换第一个匹配）**

```jsx
"a-b-c".replace("-", "_"); // "a_b-c"（只替换第一个）

"2026-02-25".replace(/-/g, "/"); // "2026/02/25"
```

- **match：正则匹配（返回数组或 null）**

```jsx
"a1b2".match(/\d/g); // ["1","2"]
```

- **search：返回首次匹配位置（找不到 -1）**

```jsx
"a1b2".search(/\d/); // 1
```

- **toUpperCase / toLowerCase：大小写转换**

```jsx
"Hi".toLowerCase(); // "hi"
"hi".toUpperCase(); // "HI"
```

- **repeat：重复 n 次**

```jsx
"ha".repeat(3); // "hahaha"
```

- **charCodeAt / codePointAt：取字符编码（unicode 相关）**

```jsx
"A".charCodeAt(0); // 65
"😀".codePointAt(0); // 128512
```

## 1.8 Math 对象常用方法

- **Math 说明**：`Math` 是内置对象，提供常用数学常量与函数（不是构造函数，不能 `new Math()`）。
- **常用常量**：`Math.PI`、`Math.E`。
- **取整相关：floor / ceil / round / trunc**

```jsx
Math.floor(1.9); // 1（向下取整）
Math.ceil(1.1);  // 2（向上取整）
Math.round(1.5); // 2（四舍五入）
Math.trunc(1.9); // 1（直接截断小数部分，ES6）
Math.trunc(-1.9); // -1
```

- **绝对值 / 最大最小：abs / max / min**

```jsx
Math.abs(-3); // 3
Math.max(1, 9, 3); // 9
Math.min(1, 9, 3); // 1

// 数组求最大最小（注意：数组很大时 spread 可能有参数长度限制）
Math.max(...[1, 9, 3]); // 9
```

- **随机数：random**

```jsx
Math.random(); // [0, 1) 之间的随机小数

// 生成 [min, max] 的整数
function randomInt(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

randomInt(1, 6); // 1~6
```

- **幂与开方：pow / sqrt / cbrt**

```jsx
Math.pow(2, 3); // 8（也可写 2 ** 3）
Math.sqrt(9); // 3
Math.cbrt(8); // 2 （立方）
```

- **符号：sign**

```jsx
Math.sign(10); // 1
Math.sign(-10); // -1
Math.sign(0); // 0
```

- **三角函数（弧度制）：sin / cos / tan**

```jsx
// 角度转弧度
const degToRad = (deg) => (deg * Math.PI) / 180;

Math.sin(degToRad(30)); // 0.5
```

## 1.9 Date 对象常用用法

- **Date 说明**：`Date` 用来处理“时间点”（时间戳）。可以 `new Date()` 创建实例。
- **创建：now / new Date / 解析字符串**

```jsx
Date.now(); // 当前时间戳（毫秒）

const d1 = new Date(); // 当前时间
const d2 = new Date(0); // 1970-01-01T00:00:00.000Z（UTC）

// 推荐：ISO 8601 字符串（跨环境更稳定）
const d3 = new Date("2026-02-25T12:00:00+08:00");

// 也可以用年月日（注意：月份从 0 开始）
const d4 = new Date(2026, 1, 25); // 2026-02-25（本地时区）
```

- **获取时间戳：getTime**

```jsx
const d = new Date();
d.getTime(); // 等价于 +d
```

- **获取/设置年月日时分秒（本地时区）：getFullYear / getMonth / ...**

```jsx
const d = new Date();

const y = d.getFullYear();
const m = d.getMonth(); // 0~11
const day = d.getDate(); // 1~31
const hh = d.getHours();
const mm = d.getMinutes();
const ss = d.getSeconds();

// 设置（会修改原 Date 对象）
d.setFullYear(2026);
d.setMonth(1); // 2 月
```

- **格式化输出：toISOString / toLocaleString**

```jsx
const d = new Date();

d.toISOString(); // ISO 字符串（UTC）
d.toLocaleString(); // 本地化字符串（受环境/语言影响）
```

- **日期加减（常用：基于时间戳）**

```jsx
const d = new Date();
const oneDayMs = 24 * 60 * 60 * 1000;

const tomorrow = new Date(d.getTime() + oneDayMs);
const diffDays = (tomorrow - d) / oneDayMs; // 1
```

- **常见坑：月份从 0 开始、字符串解析差异**
    - `new Date(2026, 1, 25)` 的 `1` 表示 **2 月**。
    - 非 ISO 格式（如 "2026/02/25"、"2026-02-25"）在不同浏览器/时区下可能解析不一致，尽量用 ISO。

## 1.10 函数：参数、柯里化与高阶函数

- **arguments：类数组参数集合（ES5 常见）**

```jsx
function sum() {
	var args = Array.prototype.slice.call(arguments);
	return args.reduce(function (acc, cur) {
		return acc + cur;
	}, 0);
}

sum(1, 2, 3); // 6
```

- **高阶函数：接收函数或返回函数**

```jsx
function withLog(fn) {
	return function () {
		console.log("start");
		var res = fn.apply(this, arguments);
		console.log("end");
		return res;
	};
}

var add = withLog(function (a, b) { return a + b; });
add(1, 2); // 打印 start/end，并返回 3
```

- **柯里化：把多参数函数拆成一系列单参函数**

```jsx
function curryAdd(a) {
	return function (b) {
		return a + b;
	};
}

var add1 = curryAdd(1);
add1(2); // 3
```

- **偏函数：预先固定部分参数**

```jsx
function multiply(a, b) { return a * b; }
var double = multiply.bind(null, 2);
double(5); // 10
```

## 1.11 严格模式（"use strict"）

- **作用**：更严格的语法与运行规则，减少隐式错误。

```jsx
"use strict";

function f() {
	return this;
}

f(); // undefined（而非 window）
```

## 1.12 异常处理与调试

- **try/catch：捕获异常，避免程序直接中断**

```jsx
try {
	JSON.parse("{bad json}");
} catch (e) {
	console.error("解析失败：", e.message);
}
```

---

# 2. ES6+ 核心特性（含后续版本常用特性）

## 2.1 let / const 与块级作用域

- **作用**：提供块级作用域，减少 var 提升与意外覆盖。

```jsx
if (true) {
	let x = 1;
	const y = 2;
}
// x / y 在这里访问会报错
```

## 2.2 解构赋值

- **作用**：从数组/对象中快速取值。

```jsx
const arr = [10, 20];
const [a, b] = arr;

const user = { id: 1, name: "A" };
const { id, name: nick } = user;
```

## 2.3 模板字符串

- **作用**：更舒服地拼接字符串与多行文本。

```jsx
const name = "Ricker";
const msg = `hello, ${name}`;
```

## 2.4 默认参数、剩余参数、展开运算符

- **默认参数：不给值时使用默认值**

```jsx
function greet(name = "匿名") {
	return "hi " + name;
}

greet(); // "hi 匿名"
```

- **剩余参数：把多余参数收集为数组**

```jsx
function sum(...nums) {
	return nums.reduce((a, b) => a + b, 0);
}

sum(1, 2, 3); // 6
```

- **展开：把数组/对象“展开”**

```jsx
const a = [1, 2];
const b = [0, ...a, 3]; // [0,1,2,3]

const o1 = { x: 1 };
const o2 = { ...o1, y: 2 }; // {x:1,y:2}
```

## 2.5 箭头函数

- **作用**：更短，并且 *不绑定自己的 this*（this 取外层）。
- 箭头函数里面根本没有自己的 `this`，而是引用外层的 `this`。

```jsx
const obj = {
	x: 1,
	getXLater() {
		setTimeout(() => {
			console.log(this.x); // 1
		}, 0);
	},
};

obj.getXLater();
```

## 2.6 对象增强

- **作用**：更简洁地写对象字面量。

```jsx
const x = 1;
const obj = {
	x,
	foo() { return "bar"; },
	["k" + x]: 100,
};
```

## 2.7 模块化：ESM（import / export）

- **作用**：官方模块标准，利于拆分与构建优化。

```jsx
// math.js
export function add(a, b) { return a + b; }
export default function sub(a, b) { return a - b; }

// main.js
import sub, { add } from "./math.js";
add(1, 2); // 3
sub(3, 1); // 2
```

### 2.7.1 export default（默认导出）命令（ES6）

- **为什么需要**：使用 `import { xxx } from "..."` 时，必须知道模块里导出的“确切名字”。
- **默认导出**：用 `export default` 给模块指定一个“默认输出”，别的模块 `import` 时可以**自己起名字**，更方便上手。

**1）默认导出（export default）**

```jsx
// export-default.js
export default function () {
	console.log("foo");
}
```

**2）导入默认导出（import 任意命名）**

```jsx
// import-default.js
import customName from "./export-default";

customName(); // "foo"
```

**3）注意点（常见坑）**

- `export default` **一个模块通常只有一个**。
- 默认导入不需要花括号：`import anyName from "./mod"`。
- 命名导入需要花括号：`import { named } from "./mod"`。
- 同时导入默认 + 命名：

```jsx
import def, { named1, named2 } from "./mod";
```

## 2.8 类（class）（ES6）

- **是什么**：`class` 是基于原型的语法糖，本质仍然是函数 + prototype。
- **作用**：更清晰地组织“构造函数 + 原型方法 + 继承”。

### 2.8.1 构造器 constructor（重点）

- **是什么**：`constructor(...)` 就是“构造器”。
- **什么时候执行**：`new ClassName(...)` 时自动执行一次。
- **主要作用**：初始化实例属性，比如 `this.name = ...`。
- **默认构造器**：
    - 如果你不写 `constructor`，JS 会自动给一个“空的 constructor”。
    - 子类 `extends` 时，默认构造器等价于 `constructor(...args){ super(...args) }`。
- **子类必须先 super**：子类 `constructor` 里必须先调用 `super(...)`，之后才能用 `this`。
- **能不能 return**：构造器一般不写 `return`。
    - `return` 一个对象，会替换掉默认创建的实例。
    - `return` 基本类型会被忽略。

```jsx
class Person {
	// constructor：构造器
	constructor(name, age) {
		// this.xxx：实例属性初始化
		this.name = name;
		this.age = age;
	}

	// 实例方法：挂在 Person.prototype 上
	sayHi() {
		return `hi, I am ${this.name}`;
	}
}

const p = new Person("Ricker", 18);
p.sayHi(); // "hi, I am Ricker"
```

### 2.8.2 基本写法（实例属性 / 实例方法）

- **实例属性**：通常在 `constructor` 里通过 `this.xxx = ...` 定义。
- **实例方法**：写在 class 代码块里，实际上挂在 `ClassName.prototype` 上。

### 2.8.3 静态成员（static）

- `static xxx`：定义 **类本身** 的属性/方法（挂在类上，不在实例上）。
- 常用于：工具方法、工厂方法、常量。

```jsx
class MathUtil {
	static PI = 3.14159; // 部分环境不支持静态字段时，可用 MathUtil.PI = ...
	static add(a, b) {
		return a + b;
	}
}

MathUtil.add(1, 2); // 3
// new MathUtil().add(...) // ❌ 实例上没有 add
```

### 2.8.4 getter / setter（访问器）

- `get xxx()`：读取属性时触发。
- `set xxx(v)`：设置属性时触发。
- 常用于：校验、计算属性、对外暴露更“像属性”的接口。

```jsx
class Counter {
	constructor() {
		this._n = 0;
	}

	get value() {
		return this._n;
	}

	set value(v) {
		if (typeof v !== "number") throw new TypeError("value must be number");
		this._n = v;
	}
}

const c = new Counter();
c.value = 10;
c.value; // 10
```

### 2.8.5 继承（extends / super）（ES6）

- `extends`：子类继承父类。
- `super(...)`：
    - 在 **子类 constructor** 里，必须先 `super(...)` 才能使用 `this`。
    - 在 **子类方法** 里，`super.method()` 调用父类同名方法。

```jsx
class Parent {
	constructor(name) {
		this.name = name;
	}
	getName() {
		return this.name;
	}
}

class Child extends Parent {
	constructor(name, age) {
		super(name); // 调父类 constructor
		this.age = age;
	}
	getName() {
		return "child: " + super.getName();
	}
}

new Child("A", 18).getName(); // "child: A"
```

### 2.8.6 常见点（面试/实战高频）

- **class 里的方法不可枚举**（和自己手动 `Foo.prototype.bar = ...` 的默认 enumerable 不同）。
- **class 不会被提升**（存在 TDZ），必须先定义再使用。
- `typeof ClassName === "function"`：类本质是函数。

```jsx
class A {}
typeof A; // "function"
```

### 2.8.7 私有字段（#）（ES2022，了解）

- `#x`：真正的私有字段，类外无法访问。

```jsx
class User {
	#password;
	constructor(pwd) {
		this.#password = pwd;
	}
	check(pwd) {
		return this.#password === pwd;
	}
}

const u = new User("123");
u.check("123"); // true
// u.#password // ❌ 语法错误
```

## 2.8.8 class 和原型的关系（理解本质）

- 实例方法在 `prototype` 上。

```jsx
class Foo {
	bar() {}
}

Foo.prototype.bar === new Foo().bar; // true
```

## 2.8.9 [new.target](http://new.target)（了解）

- 在构造函数中可用于判断是否通过 `new` 调用。

```jsx
class Base {
	constructor() {
		if (!new.target) {
			throw new Error("must be called with new");
		}
	}
}

new Base(); // ok
```

## 2.9 Promise 与异步编程

- **作用**：把异步结果抽象为对象，支持链式处理与统一错误。

```jsx
function delay(ms) {
	return new Promise((resolve) => {
		setTimeout(resolve, ms);
	});
}

delay(100)
	.then(() => console.log("done"))
	.catch((e) => console.error(e));
```

- **Promise.all：并发等待，任一失败则整体失败**

```jsx
// Promise.all：并发执行多个异步任务
// 作用：等“全部成功”后再拿到所有结果，有一个失败就整体失败

// 1) 先同时发起两个请求（注意：这里 fetch 会立即开始请求）
const pA = fetch("/a");
const pB = fetch("/b");

// 2) Promise.all 等待两个请求都完成（fulfilled）
Promise.all([pA, pB])
	.then(([resA, resB]) => {
		// resA/resB 是 Response 对象
		// 3) 再并发读取响应体（这里以 text 为例）
		return Promise.all([resA.text(), resB.text()]);
	})
	.then(([textA, textB]) => {
		// 4) 两个结果都拿到以后再一起处理
		console.log(textA, textB);
	})
	.catch((err) => {
		// 任一请求或读取失败都会到这里
		console.error("Promise.all failed:", err);
	});
```

## 2.10 async / await（日常推荐）

- **作用**：用同步风格写 Promise 异步。

```jsx
// async/await：让异步 Promise 写起来更像同步代码
// 作用：更直观地按“步骤”写异步流程，并用 try/catch 统一处理错误

async function run() {
	try {
		// 1) await 等待 fetch 返回的 Promise fulfilled
		const res = await fetch("/api");

		// 2) fetch 不会因为 404/500 自动抛错，需要手动判断
		if (!res.ok) {
			throw new Error("HTTP " + res.status);
		}

		// 3) 读取响应体，这一步也是异步的（返回 Promise）
		const data = await res.json();

		// 4) async 函数 return 的值，会被包装成 Promise.resolve(value)
		return data;
	} catch (e) {
		// 5) 任意一步 throw/Promise reject 都会进 catch
		console.error("请求失败", e);
		throw e; // 继续向上抛出，让调用者也能捕获
	}
}

// 调用示例：run() 返回 Promise
run().then((data) => console.log("ok", data));
```

## 2.11 迭代器与生成器（Iterator / Generator）

- **作用**：自定义遍历协议，支持 `for...of`。

```jsx
// 自定义可迭代对象：实现 Symbol.iterator
// 作用：让对象可以被 for...of 遍历

const obj = {
	from: 1,
	to: 3,

	// 1) 必须实现这个方法，并返回一个“迭代器对象”
	[Symbol.iterator]() {
		let cur = this.from; // 2) cur 作为迭代状态

		// 3) 迭代器对象必须有 next() 方法
		return {
			next: () => {
				// 4) next() 每次返回 { value, done }
				if (cur <= this.to) {
					return { value: cur++, done: false }; // 还有值，done=false
				}
				return { value: undefined, done: true }; // 结束，done=true
			},
		};
	},
};

// 5) for...of 会自动调用 obj[Symbol.iterator]() 并不断 next()
for (const n of obj) {
	console.log(n); // 依次输出：1 2 3
}
```

## 2.12 Map / Set / WeakMap / WeakSet

### 2.12.1 Set（ES6 新增数据结构）

- **Set 是什么**：值的集合，元素 **唯一**（内部用 SameValueZero 判断，`NaN` 也被认为相等）。
- **典型用途**：数组去重、做成员判断（比 `indexOf` 语义更清晰）、集合运算（并集/交集/差集）。

**1）创建与基本属性**

```jsx
const s = new Set([1, 1, 2, NaN, NaN]);

s.size; // 3 => {1,2,NaN}
```

**2）常用 API（增删查）**

- `add(value)`：添加元素，返回 Set 本身（可链式调用）。
- `has(value)`：判断是否包含某个元素，返回 `boolean`。
- `delete(value)`：删除指定元素，返回 `boolean`（是否删除成功）。
- `clear()`：清空所有元素，无返回值。
- `size`：当前元素个数（属性，不是函数）。

```jsx
const s = new Set();

s.add(1).add(2); // add：添加元素
s.has(1); // has：是否包含 1 => true

s.delete(2); // delete：删除 2 => true
s.has(2); // false

s.clear(); // clear：清空
s.size; // size：元素数量 => 0
```

**3）遍历（Set 可迭代）**

- `for...of`：按插入顺序遍历每个值。
- `forEach(cb)`：遍历每个值；回调签名 `cb(value, value, set)`（为了和 Map 的签名一致，所以有两个 value）。
- `values()` / `keys()`：返回值的迭代器（Set 里 `keys()` 和 `values()` 等价）。
- `entries()`：返回 `[value, value]` 的迭代器（同样为了和 Map 结构一致）。

```jsx
const s = new Set(["a", "b", "c"]);

for (const v of s) {
	console.log(v);
}

s.forEach((value) => console.log(value));

[...s.values()]; // ["a","b","c"]
[...s.keys()]; // ["a","b","c"]
[...s.entries()]; // [["a","a"],["b","b"],["c","c"]]
```

**4）Set 与 Array 互转**

```jsx
const arr = [1, 1, 2, 3];

// 去重：Set -> Array
const unique1 = [...new Set(arr)];
const unique2 = Array.from(new Set(arr));

// Array -> Set（成员判断更快、更语义化）
const set = new Set(arr);
set.has(2); // true
```

**5）集合运算（并集 / 交集 / 差集）**

```jsx
const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

// 并集
const union = new Set([...a, ...b]); // {1,2,3,4,5}

// 交集
const inter = new Set([...a].filter((x) => b.has(x))); // {3}

// 差集（a - b）
const diff = new Set([...a].filter((x) => !b.has(x))); // {1,2}
```

**6）注意点（很常见的坑）**

- **对象去重**：Set 对象是“按引用”判断相等。

```jsx
const s = new Set();
s.add({ a: 1 });
s.add({ a: 1 });

s.size; // 2（因为是两个不同引用）
```

- **-0 与 +0**：在 Set 里视为相等。

### 2.12.2 Map（ES6）

- **Map：键可为任意类型，适合做字典**

```jsx
const m = new Map();
m.set({ id: 1 }, "A");
```

### 2.12.3 WeakMap / WeakSet（ES6）

- **弱引用键**：键只能是对象。
- **不可枚举**：不能遍历 keys/values/entries。
- **常用场景**：缓存、为对象附加“私有数据”，对象释放后不会阻止 GC。

```jsx
const cache = new WeakMap();
let obj = {};
cache.set(obj, { time: Date.now() });
// obj 被释放后，缓存也会随之释放（不可枚举）
```

## 2.13 Symbol

- **作用**：创建唯一键，避免属性名冲突。

```jsx
const ID = Symbol("id");
const obj = { [ID]: 123 };
obj[ID]; // 123
```

## 2.14 反射与元编程：Proxy / Reflect

- **Proxy：拦截对象操作（get/set 等）**

```jsx
const target = { x: 1 };
const p = new Proxy(target, {
	get(obj, key) {
		console.log("get", key);
		return obj[key];
	},
});

p.x; // 打印 get x，返回 1
```

## 2.15 数值与字符串补充

- **更安全的数值判断**

```jsx
Number.isFinite(10); // true
Number.isFinite("10"); // false
Number.isInteger(10.0); // true
```

- **字符串 includes / startsWith / endsWith（ES6）**

```jsx
"hello".includes("ell"); // true
"hello".startsWith("he"); // true
"hello".endsWith("lo"); // true
```

## 2.16 内置对象常用新方法补充（Array / String）

- **Array.includes（ES2016）**：判断数组是否包含某个元素（能正确处理 `NaN`）

```jsx
[1, 2, 3].includes(2); // true
[NaN].includes(NaN); // true

// 对比：indexOf 找不到 NaN
[NaN].indexOf(NaN); // -1
```

- **String.trimStart / String.trimEnd（ES2019）**：只去头部 / 尾部空白

```jsx
"  hi".trimStart(); // "hi"
"hi  ".trimEnd(); // "hi"
```

- **String.replaceAll（ES2021）**：替换全部匹配

```jsx
"a-b-c".replaceAll("-", "_"); // "a_b_c"
```

- [**String.at](http://String.at)（ES2022）**：支持负数下标取字符

```jsx
const s = "hello";
s.at(-1); // "o"
```

---

# 3. 运行机制与核心概念（必会）

## 3.1 事件循环（Event Loop）

- **作用**：协调同步代码、宏任务、微任务的执行顺序。

```jsx
// Event Loop：宏任务 + 微任务的执行顺序示例

console.log(1); // 1) 同步代码：立刻执行

// 2) setTimeout 回调会进入“宏任务队列”（下一轮事件循环执行）
setTimeout(() => console.log(2));

// 3) Promise.then 回调会进入“微任务队列”（本轮同步结束后立刻清空）
Promise.resolve().then(() => console.log(3));

console.log(4); // 4) 同步代码：立刻执行

// 执行顺序：
// - 先同步：1 4
// - 再清空微任务：3
// - 再执行下一个宏任务：2
```

## 3.2 垃圾回收与内存

- **作用**：自动回收不再可达的对象，释放内存。

```jsx
let big = { data: new Array(1000000).fill(0) };
// ...用完
big = null; // 断开引用，方便 GC 回收
```

## 3.3 深拷贝与浅拷贝

- **浅拷贝：只复制一层引用**

```jsx
const a = { x: { y: 1 } };
const b = { ...a };
b.x.y = 2;
a.x.y; // 2（内部对象共享）
```

- **深拷贝：递归复制内部结构（常用 structuredClone）**

```jsx
// structuredClone：推荐的深拷贝方式（现代环境）
// 作用：把对象“递归复制一份”，避免修改副本影响原对象

const a = { x: { y: 1 } }; // 原对象：内部还有嵌套对象

const b = structuredClone(a); // 深拷贝：b 与 a 不共享内部引用

b.x.y = 2; // 修改副本

console.log(a.x.y); // 1：原对象不受影响
console.log(b.x.y); // 2：副本被修改
```

---

# 4. 常用 Web/工程实践（高频）

## 4.1 DOM 与事件

### 4.1.1 DOM 概念与节点类型

- **DOM 是什么**：浏览器把 HTML 文档解析成一棵“节点树”，JS 通过这棵树读写页面，Dom是js操作页面的接口。
- **常见节点**
    - `Document`：整个文档（`document`）。
    - `Element`：元素节点（如 `div`、`p`）。
    - `Text`：文本节点。
- **HTMLCollection vs NodeList**
    - `HTMLCollection`：通常是“实时集合”（DOM 变了它也变）。
    - `NodeList`：可能是静态的（如 `querySelectorAll` 返回的通常是静态）。

### 4.1.2 document 常用获取元素方法（查找元素）

> 小技巧：记住“找元素=拿到一个节点引用”，拿到以后才能改内容、改 class、绑事件。
> 

选择器方式（最常用）

- **document.querySelector(cssSelector)**：返回 *第一个* 匹配的元素，找不到返回 `null`。
- **document.querySelectorAll(cssSelector)**：返回 *所有* 匹配元素的 `NodeList`（通常是静态的）。

```jsx
const firstItem = document.querySelector(".item");
const allItems = document.querySelectorAll(".item");

console.log(firstItem); // 第一个 .item
console.log(allItems.length); // 数量
```

经典方式（按 id / class / tag，最常用）

- **document.getElementById(id)**：按 `id` 找，返回元素或 `null`。
- **document.getElementsByClassName(className)**：按 class 找，返回 `HTMLCollection`（很多场景是“实时集合”）。
- **document.getElementsByTagName(tagName)**：按标签名找，返回 `HTMLCollection`。

```jsx
const app = document.getElementById("app");
const items = document.getElementsByClassName("item");
const lis = document.getElementsByTagName("li");
//const lis = document.getElementsByTagName("li")[0]; 数组获取第几个li标签

console.log(app);
console.log(items.length);
console.log(lis.length);
```

表单常用（按 name）（使用率极低,，了解）

- **document.getElementsByName(name)**：按 `name` 属性找（常用于表单控件），返回 `NodeList`。

```jsx
const emails = document.getElementsByName("email");
```

**如何选用**：日常优先 `querySelector/querySelectorAll`（语义统一、选择器灵活）。需要“实时集合”或兼容老代码时再用 `getElementsBy*`。

### 4.1.3 创建 / 插入 / 删除节点（改 DOM 结构）

下面用一个小例子串起来：给 `#list` 追加 3 个 `li`，并删除第 1 个。

1) 创建节点（常用）

- **document.createElement(tagName)**：创建元素节点（还没进页面）。
- **document.createTextNode(text)**：创建文本节点（现在更多用 `textContent` 直接赋值）。
- document.createAttribute("id")：创建属性节点

```jsx
const li = document.createElement("li");
li.textContent = "hello"; // 给 li 设置文本

const text = document.createTextNode("world");
li.appendChild(text); // 把文本节点作为子节点插入 li

{
// 创建一个名为 "id" 的属性节点
var id = document.createAttribute("id");

// 为这个属性节点设置值为 "root"
id.value = "root";

// 将 id 属性节点添加到 <li> 元素上
li.setAttributeNode(id);
}
```

2) 插入节点

- **parent.append(child)**：插到父元素末尾（可插多个，既能插节点也能插字符串）。
- **parent.prepend(child)**：插到父元素开头。
- **node.before(newNode) / node.after(newNode)**：插到某个节点前/后。
- **parent.insertBefore(newNode, referenceNode)**：把新节点插到某个子节点前（老 API，但很常见）。

```jsx
const list = document.querySelector("#list");

// 追加到末尾
list.append(li);

// 插到第一个 li 前面
const first = list.firstElementChild;
list.insertBefore(document.createElement("li"), first);
```

3) 删除 / 替换节点

- **node.remove()**：删除当前节点（推荐）。
- **parent.removeChild(child)**：老写法，效果同删除。
- **parent.replaceChild(newNode, oldNode)**：用新节点替换旧节点（老写法）。

```jsx
const firstLi = document.querySelector("#list li");
firstLi.remove();
```

4) 性能优化：DocumentFragment（批量插入）

- **document.createDocumentFragment()**：创建“离线容器”，先把节点都放进去，最后一次性 append 到页面，减少多次回流/重绘。

```jsx
const list = document.querySelector("#list");
const frag = document.createDocumentFragment();

for (let i = 1; i <= 3; i++) {
	const li = document.createElement("li");
	li.textContent = "item " + i;
	frag.append(li);
}

list.append(frag);
```

### 4.1.4 Element 常用属性与内容操作

- **id：[Element.id](http://Element.id)**（可读写）

```jsx
// HTML：<p id="foo"></p>
const p = document.querySelector("p");
p.id; // "foo"

p.id = "bar"; // 修改 id
```

- **className：Element.className**（可读写，返回 class 字符串）

```jsx
// HTML：<div class="one two three" id="myDiv"></div>
const div = document.getElementById("myDiv");
div.className; // "one two three"

div.className = "a b"; // 直接覆盖 class 字符串
```

- **class：classList**（推荐）
    - `add(...classNames)`：添加一个或多个 class
    - `remove(...classNames)`：移除一个或多个 class
    - `contains(className)`：是否包含某个 class（返回 boolean）
    - `toggle(className, force?)`：切换 class（可选 force 强制加/删）

```jsx
// 假设 <div class="one two"></div>

el.classList.add("active"); // => class: "one two active"
el.classList.add("a", "b"); // 可一次加多个

el.classList.remove("two"); // => class: "one active a b"

el.classList.contains("active"); // true

el.classList.toggle("active"); // 没有就加，有就删
el.classList.toggle("active", true);  // 强制添加
el.classList.toggle("active", false); // 强制移除
```

- **内容：textContent / innerText/ innerHTML**

```jsx
el.textContent = "纯文本";

el.innerHTML = "<b>带标签</b>"; // 注意 XSS 风险

// 即使传入带 <b> 标签的内容，也不会被解析，只会原样展示,无法识别标签
el.innerText = "<b>带标签</b> 的文本内容";
```

- **style 属性：直接操作内联样式（推荐）**
    - 读写单个样式：`el.style.xxx = "..."`（属性名用 *camelCase*）
    - 批量写入：`el.style.cssText = "..."`
    - 读取最终样式：`getComputedStyle(el).xxx`
    - 注意：`el.style` 只代表 **内联样式**，不会读到 CSS 文件/`<style>` 里写的规则

```jsx
// 1) 单个属性（最常用）
const el = document.querySelector("div");
el.style.backgroundColor = "red";
el.style.border = "1px solid #000";
el.style.width = "100px";
el.style.height = "100px";
el.style.fontSize = "16px";

// 2) 批量设置（等价于直接改 style="..."）
// 注意：会覆盖掉之前的整个 style 字符串
el.style.cssText = "background: red; border: 1px solid #000; width: 100px; height: 100px;";

// 3) 读取最终计算后的样式（包含外部 CSS 的结果）
const css = getComputedStyle(el);
console.log(css.width);
```

- **setAttribute/getAttribute：不推荐用来改样式**
    - `setAttribute("style", "...")` 本质是拼字符串，容易覆盖已有样式
    - 只在你确实需要整体替换 style 字符串时使用

```jsx
// 不推荐（会覆盖原有 style）
el.setAttribute("style", "background:red; border:1px solid #000;");

// 读取 style 属性字符串（只读内联 style）
console.log(el.getAttribute("style"));
```

- **data-*：用 dataset（和样式无关，但常一起出现）**

```jsx
el.dataset.id = "123"; // 对应 data-id
console.log(el.dataset.id);
```

```jsx
el.getAttribute("data-id");
el.setAttribute("title", "tip");

// data-* 推荐用 dataset
el.dataset.id = "123"; // 匹配 data-id
```

- **样式：style / getComputedStyle**

```jsx
el.style.color = "red";
const css = getComputedStyle(el);
css.width; // 读取最终计算后的样式
```

### 4.1.5 元素位置与尺寸（获取元素位置）

| 属性 | 描述 |
| --- | --- |
| clientHeight | 获取元素高度包括 **padding** 部分，但是不包括 **border**、**margin** |
| clientWidth | 获取元素宽度包括 **padding** 部分，但是不包括 **border**、**margin** |
| scrollHeight | 元素总高度，它包括 **padding**，但是不包括 **border**、**margin**，包括溢出的不可见内容 |
| scrollWidth | 元素总宽度，它包括 **padding**，但是不包括 **border**、**margin**，包括溢出的不可见内容 |
| scrollLeft | 元素的水平滚动条向右滚动的像素数量 |
| scrollTop | 元素的垂直滚动条向下滚动的像素数量 |
| offsetHeight | 元素的 CSS 垂直高度（单位像素），包括元素本身的高度、**padding** 和 **border** |
| offsetWidth | 元素的 CSS 水平宽度（单位像素），包括元素本身的宽度、**padding** 和 **border** |
| offsetLeft | 到定位父级左边界的间距 |
| offsetTop | 到定位父级上边界的间距 |
- 获取视口高度（屏幕高度）（常用）

```jsx
console.log(document.documentElement.clientHeight);
```

- 页面的高度（常用）

```jsx
console.log(document.body.clientHeight);
```

- **getBoundingClientRect：相对视口的位置与尺寸**

```jsx
const rect = el.getBoundingClientRect();
rect.top; // 距离视口顶部
rect.left;
rect.width;
rect.height;
```

- **offset / client / scroll 系列（盒模型相关）**
    - `offsetWidth/offsetHeight`：包含 border + padding + content（不含 margin）。
    - `clientWidth/clientHeight`：包含 padding + content（不含 border）。
    - `scrollWidth/scrollHeight`：可滚动内容的总尺寸。
    - `scrollTop/scrollLeft`：滚动距离。
- **滚动到指定位置**

```jsx
el.scrollTo({ top: 0, behavior: "smooth" });
```

### 4.1.6 事件基础（DOM0 / DOM2）：捕获 / 冒泡 / 事件对象

1) DOM0 级事件（属性绑定）

- 写法：`el.onclick = function () {}`
- 特点：
    - **同一事件只能保留一个处理函数**（后赋值会覆盖前面的）
    - 解绑：`el.onclick = null`
    - 默认在冒泡阶段触发（本质上是绑定到对应的 `onxxx` 属性上）
    - 缺点没有和Html分离

```jsx
const btn = document.querySelector("#btn");

// 绑定（DOM0）
btn.onclick = function (e) {
	console.log("click 1");
};

// 覆盖（只会执行 click 2）
btn.onclick = function (e) {
	console.log("click 2");
};

// 解绑
btn.onclick = null;
```

2) DOM2 级事件（addEventListener/removeEventListener）

- 写法：`el.addEventListener(type, handler, options?)`
- 特点：
    - **同一事件可以绑定多个处理函数**（按注册顺序触发）
    - 可控制捕获/冒泡（`capture`）
    - 解绑要用 `removeEventListener`，并且 **handler 必须是同一个函数引用**
    - 缺点麻烦

```jsx
const btn = document.querySelector("#btn");

function h1(e) {
	console.log("h1");
}
function h2(e) {
	console.log("h2");
}

btn.addEventListener("click", h1);
btn.addEventListener("click", h2);

// 解绑：必须传入同一个函数引用
btn.removeEventListener("click", h1);
```

<aside>
✅

**实践建议**：业务中优先使用 DOM2（addEventListener）。DOM0 更适合简单 demo 或你明确只需要一个处理函数的场景。

</aside>

3) 捕获 / 冒泡（事件流）

- **事件流**：捕获（从外到内）→ 目标 → 冒泡（从内到外）。
- `addEventListener` 第三个参数：
    - `false`（默认）：在冒泡阶段触发
    - `true`：在捕获阶段触发
    - 也可以传 `{ capture: true }`

```jsx
const outer = document.querySelector("#outer");
const inner = document.querySelector("#inner");

outer.addEventListener("click", () => console.log("outer 捕获"), true);
inner.addEventListener("click", () => console.log("inner"));
outer.addEventListener("click", () => console.log("outer 冒泡"));

// 点击 inner 时：outer 捕获 -> inner -> outer 冒泡
```

4) 事件对象（Event）常用属性/方法

| 属性/方法 | 含义 | 常见用途 / 备注 |
| --- | --- | --- |
| `e.type` | 事件类型 | 例如 `"click"`、`"input"` |
| `e.target` | 真正触发事件的“最深层”元素 | 事件委托时常用，用来判断点到了哪个子元素 |
| `e.currentTarget` | 当前监听器绑定的元素 | 也就是你 `addEventListener` 绑定在哪个元素上 |
| `e.preventDefault()` | 阻止默认行为 | 如阻止 `<a>` 跳转、阻止表单提交 |
| `e.stopPropagation()` | 阻止事件继续冒泡/捕获传播 | 不影响当前元素上的其它监听器 |
| `e.stopImmediatePropagation()` | 更强的停止传播 | 除了阻止冒泡/捕获，还会阻止**当前元素**同一事件的后续监听器执行 |
| `e.bubbles` | 事件是否会冒泡（boolean） | 多数鼠标事件会冒泡；`mouseenter/leave` 不冒泡 |
| `e.cancelable` | 事件是否可被取消（boolean） | 如果是 `false`，调用 `preventDefault()` 没效果 |
| `e.defaultPrevented` | 是否已调用过 `preventDefault()` | 可用于判断默认行为是否被取消 |
| `e.eventPhase` | 当前处于事件流的哪个阶段 | 1 捕获，2 目标，3 冒泡（了解） |
| `e.timeStamp` | 事件发生的时间戳 | 常用于调试或简单节流判断（不同浏览器含义略有差异） |

```jsx
// HTML: <p id="para">Hello</p>
const para = document.querySelector("#para");

function setColor(e) {
	console.log("type:", e.type);
	console.log("target:", e.target);
	console.log("currentTarget:", e.currentTarget);
	console.log("this === currentTarget:", this === e.currentTarget);

	// 例：点击 p 就把它变红
	e.target.style.color = "red";
}

para.addEventListener("click", setColor);
```

[e.target](http://e.target)（事件源）**作用**：精准指向「用户实际点击 / 触发事件的那个元素」。

e.type（事件类型）**作用**：返回当前触发的事件名称（字符串）。

5）鼠标事件

| 事件 | 触发时机 | 补充说明 |
| --- | --- | --- |
| `click` | 按下并释放鼠标后触发（一次单击） | 通常等价于一次完整的“按下 + 抬起” |
| `dblclick` | 在同一元素上双击时触发 | 浏览器会在一定时间间隔内识别为双击 |
| `mousedown` | 按下鼠标键时触发 | 按下就触发，不需要抬起 |
| `mouseup` | 释放按下的鼠标键时触发 | 抬起鼠标按钮时触发 |
| `mousemove` | 鼠标在元素内部移动时触发 | 持续移动会高频连续触发 |

`mouseenter` / `mouseleave`

- `mouseenter`：鼠标进入一个节点时触发，进入子节点不会触发这个事件（不冒泡）。
- `mouseleave`：鼠标离开一个节点时触发，离开父节点不会触发这个事件（不冒泡）。

`mouseover` / `mouseout`

- `mouseover`：鼠标进入一个节点时触发，进入子节点会再一次触发这个事件（会冒泡）。
- `mouseout`：鼠标离开一个节点时触发，离开父节点也会触发这个事件（会冒泡）。

`mouseenter / mouseleave` vs `mouseover / mouseout`（重点区别）

| 对比项 | `mouseenter` / `mouseleave` | `mouseover` / `mouseout` |
| --- | --- | --- |
| 是否冒泡 | 不冒泡 | 会冒泡 |
| 经过子元素时 | 不会再次触发 | 会因为进入/离开子元素而多次触发 |
| 适合场景 | 更适合做“进入/离开某个区域”的 UI（例如 hover 显示面板） | 更适合配合事件委托做复杂 hover 逻辑，但需要处理频繁触发 |

### 4.1.7 事件委托（高频）

- **核心**：把监听放在父元素，利用冒泡在父元素统一处理子元素事件。

```jsx
document.querySelector("#list").addEventListener("click", (e) => {
	if (e.target.matches("li")) {
		console.log("clicked:", e.target.textContent);
	}
});
```

## 4.2 网络请求

- **fetch：基于 Promise 的请求 API**

```jsx
// fetch + Promise 链：常见写法
// 作用：先检查 HTTP 状态，再解析 JSON，最后统一 catch 错误

fetch("/api")
	.then((res) => {
		// 1) fetch 只有网络错误才会 reject，404/500 仍然是 fulfilled
		if (!res.ok) {
			// 2) 手动抛错，让它进入 catch
			throw new Error("HTTP " + res.status);
		}

		// 3) 解析响应体：res.json() 返回 Promise
		return res.json();
	})
	.then((data) => {
		// 4) 上一步 return 的数据，会作为这里的参数
		console.log("data:", data);
	})
	.catch((e) => {
		// 5) 上面任何 throw / Promise reject 都会来到这里
		console.error("request failed:", e);
	});
```

## 4.3 模块打包与工具链（概念）

- **作用**：把多个模块打包成可在浏览器/Node 运行的产物，并做优化（tree-shaking、分包等）。

```jsx
// 动态 import（常用于懒加载/按需加载）
async function load() {
	const mod = await import("./heavy-module.js");
	mod.run();
}
```

## 4.4 代码质量

- **ESLint：发现潜在问题**
- **Prettier：统一格式**
- **TypeScript：类型约束（可选）**

```jsx
// 一个简单的“更易维护”的写法示例：
const config = {
	retry: 3,
	timeout: 5000,
};
```

---

# 5. 常见面试/实战专题（按重要性）

## 5.1 防抖与节流

- **防抖：对于短时间内连续触发的事件（如滚动事件），防抖的含义就是让某个时间期限（如 1000 毫秒）内，事件处理函数只执行一次，并且在事件结束后才会执行。**

```jsx
// 防抖：在停止触发一段时间后，才真正执行一次
// 场景：输入框联想搜索，用户一直输入时不需要频繁请求
function debounce(fn, wait) {
	let timer = null; // 用来保存上一次的定时器

	return function () {
		// 每次触发都先清理掉上一次的定时器
		clearTimeout(timer);

		// 保存本次触发的参数
		const args = arguments;

		// 重新开始计时：wait 时间内如果再次触发，会被上面的 clearTimeout 取消
		timer = setTimeout(() => {
			// wait 时间到了，执行真正的函数
			fn.apply(this, args);
		}, wait);
	};
}

// 用法：把输入事件处理函数包一层防抖
const onInput = debounce((v) => console.log("search", v), 300);
```

- **节流：固定时间间隔内最多执行一次，与防抖最大区别就是事件未结束也能执行**

```jsx
// 节流：在固定时间间隔内，最多执行一次
// 场景：scroll/resize 事件非常频繁，需要限制执行频率
function throttle(fn, wait) {
	let last = 0; // 上一次真正执行 fn 的时间戳

	return function () {
		const now = Date.now(); // 当前触发的时间

		// 距离上次执行已经超过 wait 才允许执行
		if (now - last >= wait) {
			last = now; // 更新“上次执行时间”
			fn.apply(this, arguments); // 执行，并透传 this 和参数
		}
	};
}

// 用法：滚动时每 200ms 最多打印一次
const onScroll = throttle(() => console.log("scroll"), 200);
```

## 5.2 原型链、继承与 class 的关系

- **作用**：面试常考“class 是原型语法糖”。

```jsx
class A {}
typeof A; // "function"
A.prototype.constructor === A; // true
```

## 5.3 this、箭头函数与绑定

- **箭头函数解决回调丢 this**：箭头函数没有自己的 `this`，会“捕获”外层作用域的 `this`。
- **普通函数的 this 取决于调用方式**（谁调用，this 指向谁）。

```jsx
const obj = {
	x: 1,
	init() {
		// 箭头函数会捕获 init() 执行时的 this（这里就是 obj）
		setTimeout(() => console.log(this.x), 0); // 1

		// 对比：普通函数在这里默认 this 指向 window/undefined（严格模式）
		setTimeout(function () {
			console.log(this && this.x); // undefined（或 window.x）
		}, 0);
	},
};

obj.init();
```

## 5.4 Promise 题型

- **微任务优先于下一个宏任务**

```jsx
setTimeout(() => console.log("t"));
Promise.resolve().then(() => console.log("p"));
// 先 p 后 t
```

## 5.5 数组去重、对象合并、flatten 等小题

- **去重：Set**

```jsx
const arr = [1, 1, 2, 3, 3];
const unique = Array.from(new Set(arr));
unique; // [1,2,3]
```

- **flatten：flat（新环境）或递归**

```jsx
const arr = [1, [2, [3]]];
arr.flat(Infinity); // [1,2,3]
```