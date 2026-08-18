/* 单身人才认证中心 · 跨页数据 + 段位计算（localStorage） */
(function () {
  'use strict';
  var KEY = 'qixi_prank_v1';

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function write(obj) {
    try { localStorage.setItem(KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function patch(part) {
    var d = read();
    for (var k in part) d[k] = part[k];
    write(d);
    return d;
  }
  function get() { return read(); }
  function reset() { localStorage.removeItem(KEY); }

  /* —— 段位表：分数越高，段位越沙雕 —— */
  var RANKS = [
    { min: 0, title: '单身界无名小卒', grade: '无保护价值' },
    { min: 20, title: '市级单身观察员', grade: '观察期内，可申请转正' },
    { min: 40, title: '省级单身重点保护对象', grade: '享受省级狗粮补贴' },
    { min: 60, title: '国家二级单身保护动物', grade: '受《单身保护法》第 7 条保护' },
    { min: 80, title: '国家一级单身保护动物', grade: '国宝级待遇，终身荣誉' },
    { min: 95, title: '国宝级特级单身保护动物', grade: '终身荣誉 · 建议入编国家动物园' }
  ];

  function rankOf(score) {
    var r = RANKS[0];
    for (var i = 0; i < RANKS.length; i++) {
      if (score >= RANKS[i].min) r = RANKS[i];
    }
    return r;
  }

  // 总分 = 笔试(0-40) + 面试(0-30) + 加试(0-30)，满分 100
  function totalScore(d) {
    return Math.round((d.examScore || 0) + (d.interviewScore || 0) + (d.gauntletScore || 0));
  }

  // 生成证书数据（供 certificate.html 使用）
  function certificateData() {
    var d = read();
    var score = totalScore(d);
    var rank = rankOf(score);
    var years = parseInt(d.years, 10);
    if (!isFinite(years) || years < 0) years = 0;
    var id = 'SGRZ-' + String(d.idSeed || '').padStart(6, '0');
    return {
      name: d.name || '某单身人士',
      gender: d.gender || '保密',
      years: years,
      ideal: d.ideal || '是个人就行',
      score: score,
      rankTitle: rank.title,
      rankGrade: rank.grade,
      id: id
    };
  }

  // 随机证书编号种子（每份档案固定）
  function seedId() {
    var d = read();
    if (!d.idSeed) {
      d.idSeed = 100000 + Math.floor(Math.random() * 899999);
      write(d);
    }
    return d.idSeed;
  }

  window.Store = {
    get: get, set: patch, reset: reset,
    totalScore: totalScore, rankOf: rankOf,
    certificateData: certificateData, seedId: seedId,
    RANKS: RANKS
  };
})();
