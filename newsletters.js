/* ===== Newsletter list =====
   To add a newsletter: make its page (copy newsletter-2026.html), then add an entry to the TOP of this list.
   The home page shows the newest 3; newsletter.html shows all of them.
   After editing this file, bump newsletters.js?v=N in index.html and newsletter.html so browsers get the new list. */
var NEWSLETTERS = [
    {
        title: '2026 Newsletter',
        date: 'December 31, 2026',
        author: 'Amelie Cacuci',
        url: '/newsletter-2026.html',
        image: 'images/thumbs/ymca-2026-17.jpg',
        alt: 'Instructor playing a flute for students at YMCA summer camp',
        summary: "Two YMCA summer camp sessions with about 40 students a day, our Disney and Studio Ghibli concert with about 80 guests, and what's coming in 2027."
    }
];

(function () {
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    document.querySelectorAll('[data-newsletter-list]').forEach(function (list) {
        var limit = parseInt(list.getAttribute('data-limit'), 10) || NEWSLETTERS.length;
        list.innerHTML = NEWSLETTERS.slice(0, limit).map(function (n) {
            return '<article class="card newsletter-card">' +
                '<a href="' + esc(n.url) + '" class="newsletter-card-photo"><img src="' + esc(n.image) + '" alt="' + esc(n.alt) + '" loading="lazy"></a>' +
                '<p class="newsletter-kicker">' + esc(n.date) + '</p>' +
                '<h3><a href="' + esc(n.url) + '">' + esc(n.title) + '</a></h3>' +
                (n.author ? '<p class="newsletter-author">By ' + esc(n.author) + '</p>' : '') +
                '<p>' + esc(n.summary) + '</p>' +
                '<a href="' + esc(n.url) + '" class="btn btn-primary">Read</a>' +
                '</article>';
        }).join('');
    });
})();
