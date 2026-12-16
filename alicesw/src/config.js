var BASE_URL = 'https://www.alicesw.com';
try {
    if (CONFIG_URL) BASE_URL = CONFIG_URL;
} catch (error) {
}
BASE_URL = String(BASE_URL).replace(/\/+$/, '');

function siteUrl(value) {
    var url = String(value || '').trim();
    if (!url) return '';
    if (/^https?:\/\//i.test(url)) {
        return url.replace(/^https?:\/\/(?:www\.)?alicesw\.com/i, BASE_URL);
    }
    if (url.indexOf('//') === 0) return 'https:' + url;
    if (url.charAt(0) !== '/') url = '/' + url;
    return BASE_URL + url;
}

function requestHeaders() {
    return {
        'user-agent': UserAgent.chrome(),
        'accept': 'application/json',
        'referer': BASE_URL + '/'
    };
}

function apiGet(path) {
    return fetch(siteUrl(path), { headers: requestHeaders() });
}

function getText(root, selector) {
    var element = root.select(selector).first();
    return element ? String(element.text()).trim() : '';
}

function apiData(response) {
    if (!response || !response.ok) return null;
    var json = response.json();
    if (!json) return null;
    var code = parseInt(json.code, 10);
    if (code !== 0 && code !== 200) return null;
    return json.data;
}

function withPage(input, page) {
    var url = siteUrl(input);
    var pageNumber = parseInt(page, 10);
    if (isNaN(pageNumber) || pageNumber < 1) pageNumber = 1;
    url = url.replace(/([?&])page=\d+/g, '').replace(/[?&]$/, '');
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'page=' + pageNumber;
}

function getNextPage(data, page) {
    if (!data) return null;
    var current = parseInt(data.page || page, 10);
    var maximum = parseInt(data.max_page, 10);
    if (isNaN(current) || isNaN(maximum) || current >= maximum) return null;
    return String(current + 1);
}

function getBookNumber(input) {
    var match = String(input || '').match(/\/books\/(\d+)(?:[/?#]|$)/i);
    return match ? match[1] : '';
}

function imageUrl(value) {
    var url = String(value || '').trim();
    if (!url) return '';
    if (/^https?:\/\//i.test(url)) return url;
    if (url.indexOf('//') === 0) return 'https:' + url;
    if (url.charAt(0) !== '/') url = '/' + url;
    return BASE_URL + url;
}

function mapBooks(items) {
    var books = [];
    if (!items || !items.length) return books;
    items.forEach(function (item) {
        var bookNo = String(item.book_no || '').trim();
        var name = String(item.title || '').trim();
        if (!bookNo || !name) return;
        books.push({
            name: name,
            link: BASE_URL + '/books/' + bookNo,
            cover: imageUrl(item.cover_url || item.cover),
            description: String(item.synopsis || '').trim(),
            host: BASE_URL
        });
    });
    return books;
}
