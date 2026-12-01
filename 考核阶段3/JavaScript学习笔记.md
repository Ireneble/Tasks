# JavaScript 学习笔记

> 2026 秋季 Geek 考核 · 阶段三  
> 姓名：向雯静（GitHub：Ireneble） · Mentor：耿宗链

## 一、JavaScript 是什么

JS 是网页的脚本语言，负责**行为**——让页面能响应用户操作、动态改内容。HTML 是骨架、CSS 是装修，JS 就是让灯会亮、门会开的那一套开关。

任务书只要求"了解 JS"，所以我没深挖语法细节，重点学了怎么操作页面元素（DOM）和绑定事件，够支撑网页里的三个交互就行。

## 二、DOM 是什么

DOM（Document Object Model，文档对象模型）是浏览器把 HTML 解析成的一棵"对象树"，每个标签都是树上的一个节点。JS 通过操作 DOM 来改变页面。

我学到的几个常用方法：

- `document.getElementById("today")` —— 按 id 找一个元素
- `document.querySelectorAll("[data-scroll]")` —— 按条件找一批元素，返回列表
- `document.querySelector("#about")` —— 找符合条件的第一个元素

## 三、事件：让页面响应操作

```js
themeBtn.addEventListener("click", function () {
  // 按钮被点击时要做的事
});
```

`addEventListener("事件名", 处理函数)` 是最核心的模式：给元素绑定一个事件，事件发生时执行函数。除了 `click`，还有 `mouseover`、`input` 等。

## 四、我实现的三个功能

### 1. 主题切换（classList.toggle）

```js
const isDark = document.body.classList.toggle("dark");
```

这句是核心：`classList.toggle("dark")` 给 body 加上或去掉 `dark` 这个 class，并返回切换后的结果。配合 CSS 里 `body.dark` 重新定义的变量，页面就换肤了。这让我理解了"JS 改 class，CSS 负责样式"的配合方式。

### 2. 打字机效果（递归 + setTimeout）

用一个 `index` 变量记录显示到第几个字，每次 `setTimeout` 隔 100 毫秒显示下一个字，函数里再调用自己，形成循环。

```js
function type() {
  if (index < words.length) {
    typeTarget.textContent = words.substring(0, index + 1);
    index++;
    setTimeout(type, 100);
  }
}
```

### 3. 平滑滚动 + 日期显示

- 给两个按钮绑点击，从 `data-scroll` 属性读出目标，调用 `scrollIntoView({ behavior: "smooth" })` 平滑滚过去。
- 用 `new Date()` 拿到当前日期，拼成字符串填进页面。

这里踩了个小坑：`getMonth()` 返回的月份是从 0 开始的（0 代表 1 月），所以要 `+ 1` 才是真实月份。

## 五、变量声明：const 和 let

- `const` 声明不会被重新赋值的量（如 `themeBtn`、`words`）
- `let` 声明会变化的量（如 `index`）

养成习惯：优先用 const，需要改的时候再用 let。

## 六、注释

JS 注释用 `//`（单行）和 `/* */`（多行）。任务书友情提示强调写注释，我在每个功能块开头都写了"这部分干什么"，回头看能很快想起来。

## 七、小结

这个阶段我对 JS 的定位清楚了：**它不自己画界面，而是操作 HTML 元素和 CSS 类名，让页面动起来**。我掌握的也就 DOM 查询 + 事件绑定 + 改 class 这几招，但已经能做出三个交互，够用了。后面如果做更复杂的项目，再学数组、函数封装这些。
