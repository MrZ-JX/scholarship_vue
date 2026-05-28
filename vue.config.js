module.exports = {
    // 部署生产环境和开发环境下的URL。
    assetsDir: 'static',
    //
    parallel: false,
    publicPath: '/',
    outputDir: 'dist',
    devServer: {
        client: {
            overlay: {
                runtimeErrors: false,
            }
        },
        open: true,
        //前端项目域名
        //host: '47.108.150.220',
        //host: '47.93.157.193',
        host: 'localhost',
        //前端项目端口
        port: 8781,
        //配置跨域
        proxy: {
            '/api': {
                //后端项目请求接口地址
                target: 'http://127.0.0.1:9910/',//开发环境
                //target: 'http://47.93.157.193:9910',//测试环境
                //target: 'http://47.108.150.220:9910',//生产环境
                //允许跨域
                changOrigin: true,
                pathRewrite: {
                    
                    '^/api': ''
                }
            }

        }
    },
    pwa: {
        iconPaths: {
            favicon32: 'favicon.ico',
            favicon16: 'favicon.ico',
            appleTouchIcon: 'favicon.ico',
            maskIcon: 'favicon.ico',
            msTileImage: 'favicon.ico'
        }
    },
    lintOnSave:false
}
