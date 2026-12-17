/* Botões dos menus especiais (Ano Novo / Grupos de Natal) nas páginas de carta.
   Para retirar no fim da época: apagar o <nav id="cartaSpecials"> e o <script> desta página. */
(function () {
  'use strict';

  var nav = document.getElementById('cartaSpecials');
  if (!nav) return;

  var LABELS = {
    carta: { pt: "A Nossa Carta", en: "Our Menu", es: "Nuestra Carta", fr: "Notre Carte", it: "Il Nostro Menu" },
    ano:   { pt: "Menu de Ano Novo", en: "New Year's Menu", es: "Menú de Año Nuevo", fr: "Menu du Nouvel An", it: "Menu di Capodanno" },
    grupo: { pt: "Menus de Grupo de Natal" }
  };

  var lang = window.SPECIALS_LANG;
  if (!lang) {
    try { lang = localStorage.getItem('duque-lang'); } catch (e) {}
  }
  if (!LABELS.ano[lang]) lang = 'pt';

  var current = window.SPECIALS_CURRENT || 'carta';
  var links = [];
  if (current !== 'carta') links.push({ key: 'carta', href: 'carta-entradas.html' });
  links.push({ key: 'ano', href: 'menu-ano-novo.html' });
  if (lang === 'pt') links.push({ key: 'grupo', href: 'menus-grupo.html' });

  links.forEach(function (l) {
    var a = document.createElement('a');
    a.href = l.href;
    a.textContent = LABELS[l.key][lang];
    a.className = 'carta-specials__btn' + (l.key === 'carta' ? ' carta-specials__btn--plain' : '') +
      (l.key === current ? ' is-active' : '');
    if (l.key === current) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });
})();
