load('config.js');

function execute(input) {
    var url = resolveSiteUrl(input);
    if (!url) return Response.error('Missing novel URL');

    var response = fetch(url);
    if (!response.ok) return Response.error('Could not load 18mh novel details');

    var doc = response.html();
    var coverElement = doc.select('.jm-dt-cover__img').first();
    var cover = coverElement ? (coverElement.attr('data-src') || coverElement.attr('src')) : '';
    var authorElement = doc.select('.jm-dt-meta a[href*="/author/"]').first();
    var status = getText(doc, '.jm-dt-pill--st');
    var genres = [];

    doc.select('.jm-dt-tags a.jm-dt-chip').forEach(function (tag) {
        var title = String(tag.text()).trim();
        var href = resolveSiteUrl(tag.attr('href'));
        if (title && href) {
            genres.push({
                title: title,
                input: href,
                script: 'gen.js'
            });
        }
    });

    return Response.success({
        name: getText(doc, '.jm-dt-title'),
        cover: proxyCover(cover),
        author: authorElement ? String(authorElement.text()).trim() : '',
        description: getText(doc, '.jm-dt-desc__p'),
        status: status,
        ongoing: status.indexOf('连载') >= 0,
        host: BASE_URL,
        genres: genres
    });
}
