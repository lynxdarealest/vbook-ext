load('config.js');

function execute(url) {
    var pageUrl = siteUrl(url);
    if (!pageUrl) return Response.error('Missing AliceSW book URL');
    return Response.success([pageUrl]);
}
