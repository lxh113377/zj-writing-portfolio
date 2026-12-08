(function () {
  var bar = document.getElementById('progress');
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (window.scrollY / h) * 100 : 0;
    bar.style.width = p + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var targets = document.querySelectorAll('.hero-left, .portrait, section');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  targets.forEach(function (el) { io.observe(el); });

  /* 逐字浮现：按文本节点切分字符，包 span 后错峰动画，绝不切 HTML 片段 */
  var h1 = document.querySelector('h1');
  (function revealChars(root) {
    var idx = 0;
    function walk(node) {
      if (node.nodeType === 3) {
        var txt = node.nodeValue;
        var frag = document.createDocumentFragment();
        for (var k = 0; k < txt.length; k++) {
          var ch = txt.charAt(k);
          if (ch === ' ' || ch === '\n') { frag.appendChild(document.createTextNode(ch)); continue; }
          var sp = document.createElement('span');
          sp.className = 'ch';
          sp.style.animationDelay = (idx * 34) + 'ms';
          sp.textContent = ch;
          frag.appendChild(sp);
          idx++;
        }
        node.parentNode.replaceChild(frag, node);
        return;
      }
      if (node.nodeType === 1) {
        var kids = Array.prototype.slice.call(node.childNodes);
        for (var j = 0; j < kids.length; j++) walk(kids[j]);
      }
    }
    walk(root);
  })(h1);
  document.documentElement.classList.add('has-reveal');

  /* ---- 改写对比 ---- */
  var pairs = [
    {
      title: "迎新晚会推文 · 结尾段",
      meta: "校园公众号 · 第三次改写",
      old: "本次迎新晚会于 9 月 26 日晚在体育馆顺利举行，现场气氛热烈，取得了圆满成功。",
      new: "散场时灯一盏盏灭下来，还有七八个人站在台下，把刚才没喊出声的那句补喊了一遍。",
      note: "把「顺利举行、圆满成功」换成一个能看见的画面。改完之后，后台留言从 3 条变成 <b>27 条</b>。"
    },
    {
      title: "经费申请说明 · 第一段",
      meta: "学生会内部文件 · 一次通过",
      old: "为了丰富同学们的课余生活，我部门计划举办本次活动，现申请活动经费，恳请批准。",
      new: "这场活动要花 1860 元，预计覆盖 240 人：场地 400、物料 780、奖品 680。去年的同类活动实际来了 210 人，附上去年的签到表。",
      note: "把「恳请批准」换成能核对的数字。<b>四段结构</b>：要办什么、为什么值得办、钱花在哪、办完怎么复盘。"
    },
    {
      title: "志愿服务招募 · 朋友圈版",
      meta: "青协 · 三版里转化最高的一版",
      old: "现面向全院招募青年志愿者若干名，欢迎广大同学积极报名参加，共同为志愿服务事业贡献力量。",
      new: "周六上午两小时，去社区给老人装手机。不会装？现场教。报名直接回「1」。",
      note: "同一件事写了三版：通知群用正式版，朋友圈用这版。短句版报名<br /><b>转化率最高</b>——因为它只讲对方能得到什么。"
    }
  ];

  var wrap = document.getElementById('pairs');
  if (wrap) {
    pairs.forEach(function (p) {
      var el = document.createElement('div');
      el.className = 'pair';
      el.innerHTML =
        '<div class="pair-head"><h3>' + p.title + '</h3><span>' + p.meta + '</span></div>' +
        '<div class="pair-body">' +
          '<div class="ver ver-old"><span class="ver-label">交上去的第一版</span><p>' + p.old + '</p></div>' +
          '<div class="ver ver-new"><span class="ver-label">最后发出去的</span><p>' + p.new + '</p></div>' +
        '</div>' +
        '<p class="pair-note">' + p.note + '</p>';
      wrap.appendChild(el);
    });
  }
})();
/* nav scroll highlight */
(function(){
  var navSel = '.top nav a';
  var links = [].slice.call(document.querySelectorAll(navSel));
  if (!links.length) return;
  var map = {};
  links.forEach(function(a){ var id = a.getAttribute('href').slice(1); var el = document.getElementById(id); if (el) map[id] = { el: el, a: a }; });
  function sync(){
    var y = window.scrollY + window.innerHeight * 0.3, cur = null;
    Object.keys(map).forEach(function(id){ if (map[id].el.offsetTop <= y) cur = id; });
    var keys = Object.keys(map);
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = keys[keys.length - 1];
    if (!cur) cur = keys.length ? keys[0] : null;
    links.forEach(function(a){ a.classList.toggle('on', a === (cur && map[cur].a)); });
  }
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync, { passive: true });
  sync();
})();
