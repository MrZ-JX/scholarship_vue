import {createApp} from 'vue'
// @ts-ignore
import App from './App.vue'
// @ts-ignore
import router from './router'
// 引入element-plus
import ElementPlus from 'element-plus'
// 引入element-plus样式
import 'element-plus/dist/index.css'
// 引入axios
import axios from 'axios'
// 引入VueCookies
import VueCookies from 'vue3-cookies'
// 引入element-plus语言包
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import './style/element/index.scss'


const app = createApp(App)
// 全局挂载axios
app.config.globalProperties.$axios = axios
app.use(router)
app.use(VueCookies)
app.use(ElementPlus)
app.use(ElementPlus, {
    locale: zhCn,
})
app.mount('#app')
