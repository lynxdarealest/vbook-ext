load('config.js');

function execute(keyword, page) {
    var query = String(keyword || '').trim().replace(/\s*\/+\s*/g, ' ');
    if (!query) return Response.success([]);

    var pageNumber = parseInt(page, 10);
    if (isNaN(pageNumber) || pageNumber < 1) pageNumber = 1;

    var url = BASE_URL + '/novel/search/' + encodeURIComponent(query);
    if (pageNumber > 1) url += '/page/' + pageNumber;

    var response = fetch(url);
    if (!response.ok) return Response.error('Could not search 18mh novels');

    var doc = response.html();
    var books = [];
    doc.select('a.jm-rrow[data-type=novel]').forEach(function (row) {
        var image = row.select('img.jm-rrow__img').first();
        var cover = image ? (image.attr('data-src') || image.attr('src')) : '';
        var name = getText(row, '.jm-rrow__title');
        var href = resolveSiteUrl(row.attr('href'));
        if (!name || !href) return;

        books.push({
            name: name,
            link: href,
            cover: proxyCover(cover),
            host: BASE_URL
        });
    });

    var next = doc.select('a[rel=next]').first();
    if (!next) next = doc.select('a.jm-pg__step--next').first();
    return Response.success(books, next ? String(pageNumber + 1) : null);
}
