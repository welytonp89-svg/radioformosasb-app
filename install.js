/* Aviso "Instalar app" - Radio Formosa SB 87,9 FM
   Android: botao para baixar o app. iPhone: passo a passo "Adicionar a Tela de Inicio".
   Para trocar o link do Android (ex.: Play Store), mude APP_ANDROID abaixo. */
(function () {
  var APP_ANDROID = 'https://raw.githubusercontent.com/welytonp89-svg/radioformosasb-app/main/Radio-Formosa-SB-87-9.apk';
  var ANDROID_IS_STORE = false; /* true quando APP_ANDROID for link da Play Store */
  var HIDE_DAYS = 3;
  var KEY = 'rf_install_hide';

  try {
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return;
    if (window.navigator.standalone) return;
    if (/[?&]app=1/.test(location.search)) return;
  } catch (e) {}

  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  if (!isIOS && !isAndroid) return;

  try {
    var t = parseInt(localStorage.getItem(KEY) || '0', 10);
    if (t && Date.now() - t < HIDE_DAYS * 86400000) return;
  } catch (e) {}

  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (ev) { ev.preventDefault(); deferred = ev; });

  function css() {
    var s = document.createElement('style');
    s.textContent =
      '#rfi{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;justify-content:center;padding:0 10px 10px;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;transform:translateY(120%);transition:transform .35s ease}' +
      '#rfi.on{transform:translateY(0)}' +
      '#rfi .b{position:relative;width:100%;max-width:460px;background:#0A1A8C;color:#fff;border-radius:18px;padding:16px 16px 14px;box-shadow:0 8px 30px rgba(0,0,0,.45);border:2px solid #FFC83D}' +
      '#rfi .x{position:absolute;top:6px;right:8px;width:32px;height:32px;border:0;background:transparent;color:#fff;font-size:22px;line-height:32px;cursor:pointer;opacity:.85}' +
      '#rfi .h{display:flex;align-items:center;gap:12px;padding-right:26px}' +
      '#rfi img{width:52px;height:52px;border-radius:12px;background:#fff;flex:none;object-fit:cover}' +
      '#rfi .t{font-size:16px;font-weight:700;line-height:1.2}' +
      '#rfi .s{font-size:13px;opacity:.9;margin-top:2px;line-height:1.3}' +
      '#rfi .btn{display:block;margin-top:12px;background:#FFC83D;color:#0A1A8C;text-align:center;font-weight:800;font-size:16px;padding:13px;border-radius:12px;text-decoration:none;border:0;width:100%;cursor:pointer}' +
      '#rfi .l{display:block;margin-top:9px;text-align:center;color:#fff;font-size:13px;text-decoration:underline;background:none;border:0;width:100%;cursor:pointer;opacity:.9}' +
      '#rfi ol{margin:12px 0 2px;padding-left:22px;font-size:14px;line-height:1.5}' +
      '#rfi ol b{color:#FFC83D}' +
      '#rfi .sh{display:inline-block;vertical-align:-3px;width:18px;height:18px}' +
      '#rfi .n{font-size:12px;opacity:.85;margin-top:8px}';
    document.head.appendChild(s);
  }

  var SHARE = '<svg class="sh" viewBox="0 0 24 24" fill="none" stroke="#FFC83D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';

  function hide(remember) {
    var el = document.getElementById('rfi');
    if (!el) return;
    el.classList.remove('on');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 400);
    if (remember) { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
  }

  function build(icon) {
    css();
    var w = document.createElement('div');
    w.id = 'rfi';
    var head =
      '<div class="h">' + (icon ? '<img alt="" src="' + icon + '">' : '') +
      '<div><div class="t">Baixe o app da Rádio Formosa News</div>' +
      '<div class="s">87,9 FM • Ouça mais fácil, direto da tela do celular</div></div></div>';
    var body;
    if (isIOS) {
      body =
        '<ol>' +
        '<li>Toque em <b>Compartilhar</b> ' + SHARE + ' na barra do navegador</li>' +
        '<li>Escolha <b>Adicionar à Tela de Início</b></li>' +
        '<li>Toque em <b>Adicionar</b></li>' +
        '</ol><div class="n">Pronto! O ícone da rádio fica na tela do seu iPhone.</div>';
    } else {
      body =
        '<a class="btn" id="rfi-go" href="' + APP_ANDROID + '"' + (ANDROID_IS_STORE ? '' : ' download') + '>Instalar app no Android</a>' +
        (ANDROID_IS_STORE ? '' : '<div class="n">Se o Android avisar sobre segurança, toque em <b style="color:#FFC83D">Instalar assim mesmo</b>.</div>') +
        '<button class="l" id="rfi-pwa" style="display:none">ou adicionar o atalho na tela inicial</button>';
    }
    w.innerHTML = '<div class="b"><button class="x" aria-label="Fechar">×</button>' + head + body + '</div>';
    document.body.appendChild(w);
    w.querySelector('.x').onclick = function () { hide(true); };
    var go = document.getElementById('rfi-go');
    if (go) go.addEventListener('click', function () { setTimeout(function () { hide(true); }, 600); });
    var pwa = document.getElementById('rfi-pwa');
    if (pwa) {
      var show = function () { if (deferred) pwa.style.display = 'block'; };
      show(); setTimeout(show, 1500);
      pwa.onclick = function () {
        if (!deferred) return;
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; hide(true); });
      };
    }
    requestAnimationFrame(function () { setTimeout(function () { w.classList.add('on'); }, 30); });
    window.addEventListener('appinstalled', function () { hide(true); });
  }

  function start() {
    var link = document.querySelector('link[rel="manifest"]');
    if (!link) return build(null);
    var done = false;
    var go = function (ic) { if (done) return; done = true; build(ic); };
    setTimeout(function () { go(null); }, 1200);
    fetch(link.href).then(function (r) { return r.json(); }).then(function (m) {
      var ic = (m.icons || []).filter(function (i) { return !/maskable/.test(i.purpose || ''); })[0] || (m.icons || [])[0];
      go(ic ? new URL(ic.src, link.href).href : null);
    }).catch(function () { go(null); });
  }

  function ready() { setTimeout(start, 1500); }
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
})();
