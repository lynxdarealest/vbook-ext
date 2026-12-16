load('config.js');

function listingUrl(input, page) {
    var url = resolveSiteUrl(input).replace(/\/page\/\d+\/?$/, '').replace(/\/+$/, '');
    var pageNumber = parseInt(page, 10);
    if (isNaN(pageNumber) || pageNumber < 1) pageNumber = 1;
    if (pageNumber > 1) url += '/page/' + pageNumber;
    return url;
}

function nextPage(doc, page) {
    var next = doc.select('a[rel=next]').first();
    if (!next) next = doc.select('a.jm-pg__step--next').first();
    if (!next || !next.attr('href')) return null;
    var pageNumber = parseInt(page, 10);
    if (isNaN(pageNumber) || pageNumber < 1) pageNumber = 1;
    return String(pageNumber + 1);
}

function execute(input, page) {
    var pageNumber = parseInt(page, 10);
    if (isNaN(pageNumber) || pageNumber < 1) pageNumber = 1;

    var response = fetch(listingUrl(input, pageNumber));
    if (!response.ok) return Response.error('Could not load the 18mh novel list');

    var doc = response.html();
    var books = [];
    doc.select('.jm-card').forEach(function (card) {
        var link = card.select('a.jm-card__link').first();
        if (!link) link = card.select('a[href*="/novel/detail/"]').first();
        if (!link) return;

        var image = card.select('img.jm-card__img').first();
        var cover = image ? (image.attr('data-src') || image.attr('src')) : '';
        var name = getText(card, '.jm-card__title') || String(link.text()).trim();
        var href = resolveSiteUrl(link.attr('href'));
        if (!name || !href) return;

        books.push({
            name: name,
            link: href,
            cover: proxyCover(cover),
            host: BASE_URL
        });
    });

    return Response.success(books, nextPage(doc, pageNumber));
}
