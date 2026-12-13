/**
 * Dados públicos já concedidos a anon neste projecto:
 * get_app_release_config e get_public_exchange_rate.
 * A chave anon já está neste repositório (app/main.dart.js). Não vem de outro sítio.
 * O link do APK não é substituído: continua o ficheiro público app-releases/afripay.apk.
 */
(function () {
  var SUPABASE_URL = 'https://swjaxhrxznnjcqyezgbx.supabase.co';
  var ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3amF4aHJ4em5uamNxeWV6Z2J4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0NDk0NjAsImV4cCI6MjA5MjAyNTQ2MH0.hxhlX8CNd8_vFKE8I24XOz7aZahPm_7WIBDj0xSt7aw';
  var release = null;
  var releaseState = 'loading';
  var rate = null;
  var rateState = 'loading';

  function dict() {
    return (window.__afripayI18n && window.__afripayI18n.dict) || {};
  }

  function rpc(name) {
    return fetch(SUPABASE_URL + '/rest/v1/rpc/' + name, {
      method: 'POST',
      headers: {
        apikey: ANON_KEY,
        Authorization: 'Bearer ' + ANON_KEY,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: '{}',
    }).then(function (response) {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    }).then(function (data) {
      return Array.isArray(data) ? (data[0] || null) : data;
    });
  }

  function paintVersion() {
    var nodes = document.querySelectorAll('[data-release-version]');
    if (!nodes.length) return;
    var d = dict();
    var text;
    if (releaseState === 'ok' && release && release.ok === true && release.latest_version) {
      text = (d.versionPrefix || 'Versão ') + String(release.latest_version);
    } else {
      text = d.versionFallback || 'versão de teste';
    }
    nodes.forEach(function (node) {
      node.textContent = text;
    });
  }

  function paintRate() {
    var nodes = document.querySelectorAll('[data-public-rate]');
    if (!nodes.length) return;
    var d = dict();
    var text;
    var display = rate && rate.display;
    if (
      rateState === 'ok' &&
      rate &&
      rate.ok === true &&
      display &&
      display.usd_aoa &&
      display.usd_cdf
    ) {
      text = (d.rateLabel || 'Taxa pública') + ': ' + display.usd_aoa + ' · ' + display.usd_cdf;
    } else if (rateState === 'loading') {
      text = d.rateLoading || 'A ler a taxa pública…';
    } else {
      text = d.rateFallback || 'Taxa indisponível neste momento.';
    }
    nodes.forEach(function (node) {
      node.textContent = text;
    });
  }

  function paint() {
    paintVersion();
    paintRate();
  }

  window.AfripayLive = { paint: paint };

  document.addEventListener('afripay:language', paint);

  rpc('get_app_release_config').then(function (data) {
    if (!data || data.ok !== true || !data.latest_version) {
      releaseState = 'error';
      release = null;
    } else {
      release = data;
      releaseState = 'ok';
    }
    paintVersion();
  }).catch(function () {
    releaseState = 'error';
    release = null;
    paintVersion();
  });

  rpc('get_public_exchange_rate').then(function (data) {
    var display = data && data.display;
    if (!data || data.ok !== true || !display || !display.usd_aoa || !display.usd_cdf) {
      rateState = 'error';
      rate = null;
    } else {
      rate = data;
      rateState = 'ok';
    }
    paintRate();
  }).catch(function () {
    rateState = 'error';
    rate = null;
    paintRate();
  });
})();
