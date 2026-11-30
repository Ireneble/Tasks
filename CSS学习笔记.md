# CSS 学习笔记

> 2026 秋季 Geek 考核 · 阶段三  
> 姓名：向雯静（GitHub：Ireneble） · Mentor：耿宗链

## 一、CSS 是什么

CSS（Cascading Style Sheets，层叠样式表）负责网页的**表现层**——颜色、字体、间距、布局、动画。HTML 只管内容是什么，CSS 决定它长什么样。

一条 CSS 规则由两部分组成：

```css
选择器 {
  属性: 值;
  属性: 值;
}
```

比如 `.card { color: red; }` 的意思是：所有 class 为 card 的元素，文字颜色设成红色。

## 二、选择器

- **元素选择器**：`p { }` —— 选中所有 `<p>` 标签。
- **class 选择器**：`.btn { }` —— 选中所有 `class="btn"` 的元素。
- **id 选择器**：`#themeBtn { }` —— 选中 `id="themeBtn"` 的那个元素。
- **后代选择器**：`.nav a { }` —— 选中 `.nav` 里面所有的 `<a>`。

我这次用得最多的是 class 选择器，因为样式要能复用。

## 三、盒模型（重要）

每个 HTML 元素都可以看成一个盒子，从里到外是：

```
内容 content → 内边距 padding → 边框 border → 外边距 margin
```

一个关键点是 `box-sizing: border-box`。默认情况下，你给元素设 `width: 200px`，再加点 padding，实际宽度会超过 200px，布局容易算乱。加上这句后，宽度就包含 padding 和 border，好控制得多。我这次在 `*` 选择器里统一设了它。

## 四、布局

### 弹性布局 Flexbox

这是我这次做布局的主力。给父元素设 `display: flex`，子元素就会排成一行（或一列），配合几个属性控制对齐：

- `justify-content: space-between` —— 两端对齐，中间留白（用于顶部导航左右分开）
- `align-items: center` —— 垂直居中
- `gap: 22px` —— 子元素之间的间距
- `flex-direction: column` —— 改成竖着排（技能列表用）

比传统的 float 布局直观太多。

### 定位 position

- `position: sticky; top: 0;` —— 滚动时导航栏吸在顶部
- `position: absolute` —— 相对父元素定位（时间线的圆点用）

## 五、CSS 变量

这次我第一次用 CSS 变量，感觉很实用：

```css
:root {
  --accent: #5b6ef5;   /* 定义变量 */
}
.highlight {
  color: var(--accent); /* 使用变量 */
}
```

好处是颜色集中管理，改一处全站生效。更重要的是：它让**主题切换**变得简单——JS 只要给 body 加一个 `dark` class，我在 `body.dark` 里重新定义一遍这些变量的值，整个页面瞬间变色，不用逐个改颜色。

## 六、动画与过渡

- `transition: background-color 0.3s` —— 属性变化时用 0.3 秒渐变过去，主题切换不突兀。
- `@keyframes blink` + `animation` —— 打字光标的闪烁效果。

## 七、响应式

```css
@media (max-width: 600px) {
  .hero h1 { font-size: 1.9rem; }
}
```

意思是"屏幕宽度小于 600px 时才应用这些规则"，用来适配手机。我调小了手机上的标题字号和导航间距。

## 八、遇到的小坑

写时间线的竖线时，一开始不知道怎么画。后来用 `.timeline::before` 伪元素画了一条绝对定位的竖线，圆点用 `.timeline-dot` 定位到线上。伪元素（`::before` / `::after`）不写在 HTML 里，却能作为一个元素存在，挺巧妙的。

## 九、小结

CSS 的关键是理解"选择器选中谁 + 盒模型算尺寸 + flex 做布局"这三件事。剩下的就是查文档调细节。任务书说学到 35% 够用就行，我这次先掌握了高频的这部分，能支撑做出这个页面。
