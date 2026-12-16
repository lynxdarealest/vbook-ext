load('config.js');

function execute(keyword, page) {
    var query = String(keyword || '').trim();
    if (!query) return Response.success([]);

    var pageNumber = parseInt(page, 10);
    if (isNaN(pageNumber) || pageNumber < 1) pageNumber = 1;
    var input = '/api/v1/search/books?q=' + encodeURIComponent(query);
    var response = fetch(withPage(input, pageNumber), { headers: requestHeaders() });
    var data = apiData(response);
    if (!data || !data.items) return Response.error('AliceSW search failed');

    return Response.success(mapBooks(data.items), getNextPage(data, pageNumber));
}
