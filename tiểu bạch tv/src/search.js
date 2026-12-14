load('config.js');

function execute(key, page) {
    key = String(key || "");
    var pageNumber = parseInt(page || "1", 10);
    if (!pageNumber || pageNumber < 1) pageNumber = 1;

    var query = "?search=" + encodeURIComponent(key) + "&sort=new";
    var searchPath = pageNumber === 1 ? "/search.htm" : "/search-" + pageNumber + ".htm";
    var pageUrl = BASE_URL + searchPath + query;
    var res = fetch(pageUrl, { headers: { "User-Agent": UserAgent.chrome() } });
    if (!res.ok) return Response.error("Search failed: " + res.status);

    var doc = res.html();
    var data = [];
    var seen = {};

    doc.select(".thumbnail").forEach(function (el) {
        var linkEl = el.select(".caption.title a").first();
        var imgEl = el.select(".image").first();
        if (!linkEl) return;

        var href = (linkEl.attr("href") || "") + "";
        if (!href) return;

        var link = absoluteUrl(href);
        if (seen[link]) return;
        seen[link] = true;

        var tag = el.select(".duration").text().trim();
        data.push({
            name: formatName(linkEl.text().trim()),
            link: link,
            cover: extractCover(imgEl),
            description: formatDescription(extractStats(el)),
            host: BASE_URL,
            tag: tag
        });
    });

    var nextPath = "search-" + (pageNumber + 1) + ".htm" + query;
    var hasNext = doc.select(".pagination1 a[href='" + nextPath + "']").size() > 0;
    return Response.success(data, hasNext ? String(pageNumber + 1) : null);
}
