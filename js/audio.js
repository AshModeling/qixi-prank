/* 单身人才认证中心 · 音效系统（Web Audio 合成，零依赖）
   规则：首次用户手势自动建 AudioContext；点任意处触发 + 涟漪反馈；
   音效独立于任何"背景音乐"，无 <audio> 元素。 */
(function () {
  'use strict';
  var ctx = null;

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(type, f0, f1, t0, dur, gain) {
    var c = ctx;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(1, f0), t0);
    if (f1 && f1 !== f0) {
      o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }

  function noise(t0, dur, gain, lowpass) {
    var c = ctx;
    var len = Math.max(1, Math.floor(c.sampleRate * dur));
    var buf = c.createBuffer(1, len, c.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = c.createBufferSource();
    src.buffer = buf;
    var g = c.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    var f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = lowpass || 1200;
    src.connect(f); f.connect(g); g.connect(c.destination);
    src.start(t0);
  }

  var sounds = {
    // 叮（成功/选择）
    ding: function (t) {
      tone('sine', 880, 1320, t, 0.18, 0.35);
      tone('sine', 1760, 1760, t + 0.02, 0.12, 0.18);
    },
    // 弹簧
    boing: function (t) {
      tone('sine', 180, 90, t, 0.4, 0.4);
      tone('square', 120, 60, t, 0.35, 0.12);
    },
    // 错误蜂鸣
    buzzer: function (t) {
      tone('sawtooth', 160, 155, t, 0.5, 0.3);
      tone('sawtooth', 161, 156, t, 0.5, 0.3);
    },
    // 失望（下行）
    womp: function (t) {
      tone('sawtooth', 320, 110, t, 0.55, 0.25);
      tone('sine', 160, 60, t + 0.05, 0.5, 0.25);
    },
    // 气泡
    pop: function (t) {
      tone('sine', 500, 900, t, 0.09, 0.35);
    },
    // 盖章"啪"
    stamp: function (t) {
      noise(t, 0.1, 0.5, 900);
      tone('sine', 220, 90, t, 0.18, 0.4);
    },
    // 整蛊"吱"
    squeak: function (t) {
      tone('sawtooth', 600, 1400, t, 0.25, 0.16);
      tone('sine', 900, 2000, t, 0.22, 0.1);
    },
    // 发证小号
    fanfare: function (t) {
      var notes = [523, 659, 784, 1046];
      for (var i = 0; i < notes.length; i++) {
        tone('square', notes[i], notes[i], t + i * 0.13, 0.16, 0.22);
        tone('sine', notes[i] / 2, notes[i] / 2, t + i * 0.13, 0.18, 0.18);
      }
    }
  };

  function play(name) {
    var c = ensure();
    if (!c) return;
    var fn = sounds[name] || sounds.ding;
    fn(c.currentTime + 0.01);
  }

  function ripple(x, y) {
    var el = document.createElement('span');
    el.className = 'ripple';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 520);
  }

  // 全局：首次手势建上下文；点任意处发声 + 涟漪（排除音乐控制类，本项目无背景音乐，故全部触发）
  var lastHit = 0;
  document.addEventListener('pointerdown', function (e) {
    ensure();
    var now = Date.now();
    if (now - lastHit < 60) return;
    lastHit = now;
    ripple(e.clientX, e.clientY);
    play('pop');
  }, { passive: true });

  window.SFX = { play: play, ensure: ensure };
})();
