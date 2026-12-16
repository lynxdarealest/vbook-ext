load('config.js');

function execute(input) {
    var bookNo = getBookNumber(input);
    if (!bookNo) return Response.error('Invalid AliceSW book URL');

    var lookupData = apiData(apiGet('/api/v1/books/by-no/' + bookNo));
    if (!lookupData || !lookupData.id) return Response.error('AliceSW book was not found');

    var chapters = apiData(apiGet('/api/v1/books/' + lookupData.id + '/chapters'));
    if (!chapters || !chapters.length) return Response.error('AliceSW chapter list is empty');

    var result = [];
    chapters.forEach(function (chapter) {
        var chapterNo = String(chapter.chapter_no || '').trim();
        var name = String(chapter.display_title || chapter.title || '').trim();
        if (!chapterNo || !name) return;
        result.push({
            name: name,
            url: BASE_URL + '/read/' + chapterNo,
            host: BASE_URL,
            pay: !chapter.is_free
        });
    });
    return Response.success(result);
}
