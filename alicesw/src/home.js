function execute() {
    return Response.success([
        { title: '最新更新', input: '/api/v1/search/books?sort=latest', script: 'gen.js' },
        { title: '最新上架', input: '/api/v1/search/books?sort=newest', script: 'gen.js' },
        { title: '最多阅读', input: '/api/v1/search/books?sort=view_count', script: 'gen.js' },
        { title: '最多收藏', input: '/api/v1/search/books?sort=favorites', script: 'gen.js' },
        { title: '字数最多', input: '/api/v1/search/books?sort=words', script: 'gen.js' }
    ]);
}
