// 하위 페이지 목차 번호·지금 보는 절 표시(2026-11-30, index 오른쪽 절 안내와 같은 방식).
// 기존 nav.toc 링크에 01·02… 번호를 붙이고, 화면 위쪽 1/3 선을 지난 마지막 절을 강조한다.
// 넓은 화면(1160px 이상)은 왼쪽 목차가 따라 내려오고, 좁은 화면은 목차 상자를 지나면 아래 알약에 번호·절 이름을 보인다.
addEventListener('DOMContentLoaded', function () {
  var links = [].slice.call(document.querySelectorAll('nav.toc li > a[href^="#"]'));
  if (!links.length) return;
  var n = 0;
  links.forEach(function (a) {
    if (a.parentElement.classList.contains('toc-sub')) return;
    var no = document.createElement('span');
    no.className = 'toc-no';
    no.textContent = String(++n).padStart(2, '0');
    a.insertBefore(no, a.firstChild);
  });
  var secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var toc = document.querySelector('nav.toc');
  var pill = document.createElement('div');
  pill.className = 'toc-mpager';
  pill.setAttribute('aria-hidden', 'true');
  pill.innerHTML = '<b class="mno"></b><span class="mlb"></span>';
  document.body.appendChild(pill);
  var mno = pill.querySelector('.mno'), mlb = pill.querySelector('.mlb');
  function label(a) {
    var t = a.cloneNode(true), no = t.querySelector('.toc-no');
    if (no) no.remove();
    return t.textContent.trim();
  }
  function spy() {
    var y = innerHeight / 3, k = 0;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= y) k = i; });
    links.forEach(function (a, i) { a.parentElement.classList.toggle('on', i === k); });
    var top = links[k];
    while (top.parentElement.classList.contains('toc-sub') && k > 0) top = links[--k];
    var no = top.querySelector('.toc-no');
    mno.textContent = no ? no.textContent : '';
    mlb.textContent = label(top);
    pill.classList.toggle('show', toc.getBoundingClientRect().bottom < 0);
  }
  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', spy);
  spy();
});
