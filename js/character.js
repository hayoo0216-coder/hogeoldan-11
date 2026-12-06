(function () {
  var c = window.HG_SITE.characters.find(function(x) { return x.slug === document.body.dataset.slug; });
  if (!c) return;
  var $ = function(id) { return document.getElementById(id); };
  $('cp-name').textContent = c.name;
  $('cp-en').textContent = c.en;
  var po = $('d-poster'); po.src = '../../' + c.poster; po.alt = c.name + ' 실루엣 포스터';
  c.profiles.forEach(function(p) {
    var profile = document.createElement('article'); profile.className = 'd-profile';
    if (c.profiles.length > 1) {
      var h = document.createElement('h2'); h.className = 'd-profile-name'; h.textContent = p.name + ' ' + p.en; profile.appendChild(h);
    }
    var catchphrase = document.createElement('p'); catchphrase.className = 'd-catch'; catchphrase.textContent = p.catchphrase; profile.appendChild(catchphrase);
    [['캐릭터 서사','STORY','story'], ['캐릭터 디자인','DESIGN','design'], ['주요 능력','ABILITY','ability']].forEach(function(r) {
      var block = document.createElement('section'); block.className = 'd-block';
      var heading = document.createElement('h3'); heading.textContent = r[0]; var small = document.createElement('small'); small.textContent = r[1]; heading.appendChild(small); block.appendChild(heading);
      var rule = document.createElement('div'); rule.className = 'd-rule'; block.appendChild(rule);
      if (r[2] === 'ability') {
        var ul = document.createElement('ul'); ul.className = 'ability-list';
        p.ability.forEach(function(t) { var li = document.createElement('li'); var split = t.indexOf(' — '); var strong = document.createElement('strong'); strong.textContent = t.slice(0,split); li.appendChild(strong); li.appendChild(document.createTextNode(t.slice(split))); ul.appendChild(li); }); block.appendChild(ul);
      } else {
        p[r[2]].forEach(function(t) { var para = document.createElement('p'); para.textContent = t; block.appendChild(para); });
      }
      profile.appendChild(block);
    });
    $('profiles').appendChild(profile);
  });
  document.querySelectorAll('.reveal').forEach(function(el) { el.classList.add('in'); });
  // Enter the separate reader only after the visitor scrolls down to the end.
  // An additional downward gesture at the end works even if the browser has no scroll room left.
  var link = $('reader-link'), lastY = window.scrollY, navigating = false, armed = false, touchY = null;
  function atEnd() { return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8; }
  function enter() { if (navigating) return; navigating = true; location.assign(link.href); }
  function down() { armed = true; if (atEnd()) enter(); }
  window.addEventListener('pointerdown', function(e) { if (e.clientX >= document.documentElement.clientWidth - 20) armed = true; }, {passive:true});
  window.addEventListener('wheel', function(e) { if (e.deltaY > 0 && !e.ctrlKey) down(); }, {passive:true});
  window.addEventListener('touchstart', function(e) { touchY = e.touches[0].clientY; }, {passive:true});
  window.addEventListener('touchmove', function(e) { if (touchY !== null && touchY - e.touches[0].clientY > 20) { down(); touchY = e.touches[0].clientY; } }, {passive:true});
  window.addEventListener('keydown', function(e) { if (!e.defaultPrevented && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && ['ArrowDown','PageDown','End',' '].includes(e.key) && !['BUTTON','A','INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) down(); });
  window.addEventListener('scroll', function() { var y = window.scrollY; if (armed && y > lastY && atEnd()) enter(); lastY = y; }, {passive:true});
  window.addEventListener('pageshow', function() { navigating = false; armed = false; lastY = window.scrollY; });
  // Preserve any old #webtoon bookmark as well.
  if (location.hash === '#webtoon') location.replace(link.href);
})();
