load('config.js');

function execute(input, page) {
    var pageNumber = parseInt(page, 10);
    if (isNaN(pageNumber) || pageNumber < 1) pageNumber = 1;

    var response = fetch(withPage(input, pageNumber), { headers: requestHeaders() });
    var data = apiData(response);
    if (!data || !data.items) return Response.error('Could not load AliceSW novels');

    return Response.success(mapBooks(data.items), getNextPage(data, pageNumber));
}
