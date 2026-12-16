load('config.js');

function execute(input) {
    var bookNo = getBookNumber(input);
    if (!bookNo) return Response.error('Invalid AliceSW book URL');

    var lookupData = apiData(apiGet('/api/v1/books/by-no/' + bookNo));
    if (!lookupData || !lookupData.id) return Response.error('AliceSW book was not found');

    var book = apiData(apiGet('/api/v1/books/' + lookupData.id));
    if (!book) return Response.error('Could not load AliceSW book details');

    var status = '';
    var pageResponse = fetch(siteUrl(input), {
        headers: {
            'user-agent': UserAgent.chrome(),
            'accept': 'text/html',
            'referer': BASE_URL + '/'
        }
    });
    if (pageResponse && pageResponse.ok) {
        var page = pageResponse.html();
        status = getText(page, '[class*="page_badges__"]');
    }

    var genres = [];
    if (book.category && book.category.name) {
        genres.push({
            title: String(book.category.name),
            input: '/api/v1/search/books?category=' + encodeURIComponent(book.category.name),
            script: 'gen.js'
        });
    }
    if (book.tags && book.tags.forEach) {
        book.tags.forEach(function (tag) {
            var tagName = String(tag.name || '').trim();
            if (tagName) {
                genres.push({
                    title: tagName,
                    input: '/api/v1/search/books?tag=' + encodeURIComponent(tagName),
                    script: 'gen.js'
                });
            }
        });
    }

    return Response.success({
        name: String(book.title || ''),
        cover: imageUrl(book.cover_url),
        author: book.author ? String(book.author.pen_name || '') : '',
        description: String(book.synopsis || ''),
        detail: book.category && book.category.name ? String(book.category.name) : '',
        status: status,
        ongoing: status ? status.indexOf('已完结') < 0 : true,
        lastUpdate: String(book.last_chapter_at || ''),
        host: BASE_URL,
        genres: genres
    });
}
