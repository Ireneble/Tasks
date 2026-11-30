/*
  script.js —— 网页的"动作"
  JS 负责：让页面能响应用户操作、动态改变内容。
  三个小功能：
    1. 切换深色/浅色主题
    2. 打字机效果
    3. 按钮点击平滑滚动 + 显示今天的日期
*/

/* ===== 功能 1：主题切换 ===== */
// document.getElementById 用来"抓住"页面上 id 对应的那个元素
const themeBtn = document.getElementById("themeBtn");

// addEventListener("click", ...) 的意思是：给按钮绑定一个"被点击时"的动作
themeBtn.addEventListener("click", function () {
  // classList.toggle("dark")：如果 body 上没有 dark 就加上，有就去掉
  // 返回切换后的结果：加上了返回 true，去掉了返回 false
  const isDark = document.body.classList.toggle("dark");

  // 根据当前是不是深色，改按钮上显示的文字和图标
  if (isDark) {
    themeBtn.textContent = "☀️ 日间";
  } else {
    themeBtn.textContent = "🌙 夜间";
  }
});

/* ===== 功能 2：打字机效果 ===== */
// 要逐字显示出来的文字
const words = "把想法变成能看见的页面，这就是我喜欢前端的原因。";
// 找到要显示文字的那个元素
const typeTarget = document.getElementById("typewriter");
let index = 0; // 记录当前显示到第几个字

function type() {
  if (index < words.length) {
    // substring(0, index + 1) 取从开头到当前位置的字
    typeTarget.textContent = words.substring(0, index + 1);
    index++;
    // setTimeout：隔 100 毫秒再调用自己一次，形成逐字出现的效果
    setTimeout(type, 100);
  }
}
// 页面加载完 500 毫秒后开始打字
setTimeout(type, 500);

/* ===== 功能 3a：按钮点击平滑滚动 ===== */
// querySelectorAll 找到所有带 data-scroll 属性的按钮（这里有 2 个）
const scrollButtons = document.querySelectorAll("[data-scroll]");

scrollButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // 从按钮的 data-scroll 属性里读出目标位置，比如 "#about"
    const targetId = button.getAttribute("data-scroll");
    // 找到目标元素，调用 scrollIntoView 滚过去（behavior: smooth 表示平滑滚动）
    document.querySelector(targetId).scrollIntoView({ behavior: "smooth" });
  });
});

/* ===== 功能 3b：显示今天的日期 ===== */
// 新建一个日期对象，默认就是现在的时间
const now = new Date();
const year = now.getFullYear();
const month = now.getMonth() + 1; // 注意：JS 的月份从 0 开始，所以要 +1
const day = now.getDate();
// 把年月日拼成字符串，填进页面上 id 为 today 的 span 里
document.getElementById("today").textContent = `${year} 年 ${month} 月 ${day} 日`;
