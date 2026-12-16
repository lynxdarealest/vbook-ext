load('config.js');

function execute(input) {
    var url = resolveSiteUrl(input);
    if (!url) return Response.error('Missing chapter URL');

    var response = fetch(url);
    if (!response.ok) return Response.error('Could not load 18mh chapter');

    var doc = response.html();
    var content = doc.select('.jm-rd-text').first();
    if (!content) return Response.error('Could not find the chapter text');
    return Response.success(String(content.html()));
}
