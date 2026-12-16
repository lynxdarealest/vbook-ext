load('config.js');

function execute(input) {
    var url = siteUrl(input);
    if (!url) return Response.error('Missing AliceSW chapter URL');

    var browser = Engine.newBrowser();
    try {
        browser.setUserAgent(UserAgent.android());
        browser.launch(url, 20000);

        var html = browser.html(20000);
        var doc = Html.parse(String(html || ''));
        var article = doc.select('article[class*="page_article__"]').first();
        if (!article) article = doc.select('[class*="page_article__"]').first();
        if (!article) return Response.error('AliceSW did not render chapter content');

        return Response.success(String(article.html()));
    } catch (error) {
        return Response.error('Could not load AliceSW chapter: ' + String(error));
    } finally {
        browser.close();
    }
}
