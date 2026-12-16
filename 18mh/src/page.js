load('config.js');

function execute(url) {
    var pageUrl = resolveSiteUrl(url);
    if (!pageUrl) return Response.error('Missing chapter URL');
    return Response.success([pageUrl]);
}
