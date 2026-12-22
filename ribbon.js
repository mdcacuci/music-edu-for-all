// Supporter ribbon on the home page: repeats the list so it scrolls in a seamless loop.
// Without this script (or with "reduce motion" turned on) the list simply sits in a row you can scroll sideways.
(function () {
    var track = document.querySelector('.ribbon-track');
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var viewport = track.parentElement;
    var originals = Array.prototype.slice.call(track.children);

    function addCopy() {
        originals.forEach(function (item) {
            var copy = item.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true'); // screen readers hear each supporter once
            copy.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
            track.appendChild(copy);
        });
    }

    // One "half" must be at least as wide as the screen; the track holds two identical halves and slides by one half.
    var setWidth = track.scrollWidth;
    var copiesPerHalf = Math.max(1, Math.ceil(viewport.clientWidth / setWidth));
    for (var i = 1; i < copiesPerHalf * 2; i++) addCopy();

    var halfWidth = setWidth * copiesPerHalf;
    track.style.setProperty('--ribbon-duration', Math.round(halfWidth / 45) + 's'); // about 45 pixels per second
    track.classList.add('is-moving');
})();
