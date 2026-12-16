var BASE_URL = 'https://18mh.net';
try {
    if (CONFIG_URL) BASE_URL = CONFIG_URL;
} catch (error) {
}
BASE_URL = String(BASE_URL).replace(/\/+$/, '');

function resolveSiteUrl(value) {
    var url = String(value || '').trim();
    if (!url) return '';

    if (/^https?:\/\//i.test(url)) {
        return url.replace(/^https?:\/\/(?:www\.)?18mh\.net/i, BASE_URL);
    }
    if (url.indexOf('//') === 0) return 'https:' + url;
    if (url.charAt(0) !== '/') url = '/' + url;
    return BASE_URL + url;
}

function getText(root, selector) {
    var element = root.select(selector).first();
    return element ? String(element.text()).trim() : '';
}

function proxyCover(value) {
    var url = String(value || '').trim();
    if (!url || url.indexOf('loading.svg') >= 0) return '';
    if (url.indexOf('//') === 0) url = 'https:' + url;
    else if (url.charAt(0) === '/') url = resolveSiteUrl(url);
    return 'https://base64-image.luhanhgia09.workers.dev/proxy?url=' + encodeURIComponent(url);
}
