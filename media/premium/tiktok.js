// Pixel do TikTok (Brasil) - DC82RVRC77UFT0UGJT8G
// Esta página só envia PageView, ViewContent e InitiateCheckout.
// A COMPRA NÃO é enviada daqui nem do servidor: só o pixel colado na Cakto a envia (evita contar a venda a dobrar).
(function () {
  var TT_PIXEL = 'DC82RVRC77UFT0UGJT8G';
  var PRODUTO = { content_id: 'colecao-pgv', content_name: 'Colecao Pequenos Grandes Valores', content_type: 'product', quantity: 1, price: 29.9 };
  !function (w, d, t) {
    w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
    ttq.methods = ['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie','holdConsent','revokeConsent','grantConsent'];
    ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
    ttq.load = function (e, n) { var r = 'https://analytics.tiktok.com/i18n/pixel/events.js', o = n && n.partner; ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = r, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {};
      n = d.createElement('script'); n.type = 'text/javascript'; n.async = !0; n.src = r + '?sdkid=' + e + '&lib=' + t; e = d.getElementsByTagName('script')[0]; e.parentNode.insertBefore(n, e); };
    ttq.load(TT_PIXEL); ttq.page();
  }(window, document, 'ttq');

  var dados = { contents: [PRODUTO], value: 29.9, currency: 'BRL' };
  window.ttq.track('ViewContent', dados);

  var enviado = false;
  document.addEventListener('click', function (ev) {
    if (enviado || !ev.target.closest || !ev.target.closest('[data-checkout]')) return;
    enviado = true; // uma vez por visita
    window.ttq.track('InitiateCheckout', dados);
  }, true);
})();
