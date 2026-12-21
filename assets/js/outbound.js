(function () {
  // Umami tracks clicks on data-umami-event elements itself and holds same-tab navigation until the event is sent
  document.querySelectorAll('a[href]').forEach(function (a) {
    if (!/^https?:$/.test(a.protocol) || a.hostname === location.hostname) return;
    a.setAttribute('data-umami-event', 'outbound-link');
    a.setAttribute('data-umami-event-url', a.href);
  });
})();
