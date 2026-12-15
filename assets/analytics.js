/*
 * Privacy-friendly analytics hook.
 * Disabled by default: no requests are made unless a page includes
 * <meta name="ms-analytics" content="https://YOURCODE.goatcounter.com/count" />
 * GoatCounter works without cookies. Update the privacy policy before enabling.
 */
(function () {
  var meta = document.querySelector('meta[name="ms-analytics"]');
  if (!meta) return;
  var endpoint = (meta.getAttribute("content") || "").trim();
  if (!endpoint) return;

  function send(path, title) {
    var url = endpoint + (endpoint.indexOf("?") === -1 ? "?" : "&") +
      "p=" + encodeURIComponent(path) + "&t=" + encodeURIComponent(title || document.title);
    try {
      fetch(url, { mode: "no-cors", keepalive: true, credentials: "omit" }).catch(function () {});
    } catch (e) {}
  }

  send(location.pathname + location.search + location.hash);
  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("a[data-track]") : null;
    if (!link) return;
    send("/outbound/" + link.getAttribute("data-track"));
  });
})();
