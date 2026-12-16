function execute() {
    var names = [
        '校园', '玄幻', '乡村', '都市', '乱伦', '武侠', '系统', '穿越', '科幻',
        '同人', '奇幻', '明星', '百合', '重口', '反差', '纯爱', '伪娘', '凌辱',
        '媚黑', 'NTR', '熟女', '言情', '调教', '耽美', '堕落', '经典', '其他'
    ];
    var genres = [];
    names.forEach(function (name) {
        genres.push({
            title: name,
            input: '/api/v1/search/books?category=' + encodeURIComponent(name),
            script: 'gen.js'
        });
    });
    return Response.success(genres);
}
