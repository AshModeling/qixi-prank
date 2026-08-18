/* 单身人才认证中心 · 主题工具（跨页通用小工具） */
(function () {
  'use strict';

  // 随机取数组元素
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // 更新顶部进度条（第 n 关 / total 关）
  function setProgress(n, total) {
    var fill = document.querySelector('.progress-fill');
    var pct = document.querySelector('.pct');
    var tag = document.querySelector('.progress-bar .tag');
    if (tag) tag.textContent = '第 ' + n + ' / ' + total + ' 关';
    if (fill) fill.style.width = Math.round((n / total) * 100) + '%';
    if (pct) pct.textContent = Math.round((n / total) * 100) + '%';
  }

  // 打字机效果（逐字打印到元素）
  function typewriter(el, text, speed, done) {
    el.textContent = '';
    var i = 0;
    speed = speed || 40;
    (function step() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i++);
        setTimeout(step, speed);
      } else if (done) done();
    })();
  }

  // 页面抖动
  function shake(el) {
    if (!el) el = document.body;
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
  }

  window.Theme = { pick: pick, setProgress: setProgress, typewriter: typewriter, shake: shake };
})();
