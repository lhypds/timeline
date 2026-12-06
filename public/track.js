// Usage tracking: reports what happens on the site to gift (POST /track).
// A plain script shared by the index page and every timeline page. The
// timeline app (__timeline__) is a separate repo and knows nothing of this, so
// its controls are watched from here, by id, rather than wired inside it.
var TRACK_URL = 'https://gift.gcc3.com/track';
var TRACK_APP = 'timeline';

function track(action, info) {
  try {
    var data = { host: location.host, path: location.pathname };
    for (var key in info) data[key] = info[key];
    var body = JSON.stringify({ app: TRACK_APP, action: action, info: data });
    if (navigator.sendBeacon && navigator.sendBeacon(TRACK_URL, body)) return;
    fetch(TRACK_URL, { method: 'POST', body: body, keepalive: true }).catch(function () {});
  } catch (e) {
    // Tracking never gets in the site's way.
  }
}

track('open');

// Capture phase: the app's own handlers stop propagation and, for a language
// change, reload the page.
document.addEventListener('click', function (e) {
  var el = e.target;
  if (!el || !el.closest) return;
  var item = el.closest('#lang-menu a');
  if (item) {
    if (item.className !== 'active') track('switch_language', { lang: item.innerText.toLowerCase() });
  } else if (el.closest('#zoom-in')) {
    track('zoom', { direction: 'in' });
  } else if (el.closest('#zoom-out')) {
    track('zoom', { direction: 'out' });
  } else if (el.closest('#help-button')) {
    track('open_help');
  }
}, true);
