load('config.js');

function execute(input) {
    var url = resolveSiteUrl(input);
    if (!url) return Response.error('Missing novel URL');

    var response = fetch(url);
    if (!response.ok) return Response.error('Could not load 18mh chapter list');

    var doc = response.html();
    var chapters = [];
    doc.select('a.jm-dt-ch').forEach(function (element) {
        var title = getText(element, '.jm-dt-ch__t');
        if (!title) title = getText(element, '.jm-dt-ch__no');
        if (!title) title = String(element.text()).trim();

        var chapterUrl = resolveSiteUrl(element.attr('href'));
        if (title && chapterUrl) {
            chapters.push({
                name: title,
                url: chapterUrl,
                host: BASE_URL
            });
        }
    });

    return Response.success(chapters);
}
