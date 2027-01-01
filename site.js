/* Etmar-Website: Sprachwahl, Inhaltsverzeichnis. Kein Abruf, keine Cookies:
   Die Sprachwahl liegt im localStorage. */
(function () {
  'use strict';

  // ---- Sprachwahl merken und die Sprungmarke mitnehmen
  document.querySelectorAll('[data-sprache]').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('etmar-lang', a.getAttribute('data-sprache')); } catch (e) {}
      if (location.hash) a.href = a.href.split('#')[0] + location.hash;
    });
  });

  // ---- Inhaltsverzeichnis: schmal eingeklappt, breit immer offen; aktueller Abschnitt markiert
  var inhalt = document.querySelector('nav.inhalt details');
  if (inhalt) {
    var breit = window.matchMedia('(min-width: 62rem)');
    if (!breit.matches) inhalt.open = false;
    var gleich = function () { if (breit.matches) inhalt.open = true; };
    if (breit.addEventListener) breit.addEventListener('change', gleich); else breit.addListener(gleich);
    inhalt.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { if (!breit.matches) inhalt.open = false; });
    });
    if ('IntersectionObserver' in window) {
      var links = {};
      inhalt.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
      var seher = new IntersectionObserver(function (e) {
        e.forEach(function (x) {
          if (!x.isIntersecting) return;
          Object.keys(links).forEach(function (k) { links[k].classList.remove('hier'); });
          if (links[x.target.id]) links[x.target.id].classList.add('hier');
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      Object.keys(links).forEach(function (k) { var el = document.getElementById(k); if (el) seher.observe(el); });
    }
  }
})();
