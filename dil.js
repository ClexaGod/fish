// Sends the reader to the page in their language: Turkish for Turkish, English for everything
// else. A choice made with the language link (?dil=tr or ?dil=en) is kept in the browser.
(function () {
    var page = document.documentElement.lang === 'tr' ? 'tr' : 'en';
    var asked = new URLSearchParams(location.search).get('dil');
    var store = null;
    try { store = window.localStorage; } catch (e) {}
    if (asked === 'tr' || asked === 'en') {
        if (store) store.setItem('olta-dil', asked);
        return;
    }
    var kept = store ? store.getItem('olta-dil') : null;
    var phone = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase();
    var want = kept || (phone.slice(0, 2) === 'tr' ? 'tr' : 'en');
    if (want === page) return;
    var other = document.querySelector('link[rel="alternate"][hreflang="' + want + '"]');
    if (other) location.replace(other.href);
})();
