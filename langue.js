// Langue du site : FR par défaut, EN si le navigateur est en anglais ou si on clique sur le bouton.
(function () {
  var l = localStorage.getItem('langue') || ((navigator.language || 'fr').slice(0, 2) === 'fr' ? 'fr' : 'en');
  document.documentElement.lang = l;
  window.changerLangue = function () {
    l = l === 'fr' ? 'en' : 'fr';
    localStorage.setItem('langue', l);
    document.documentElement.lang = l;
  };
})();
