import Cookie from 'js-cookie'
import Cookies from "js-cookie"
// 设置cookie
export const setCookie = (key='X-Token',val)=>{
    Cookie.set(key,val,{
        expires: 30
    })
}

// 获取cookie
export const getCookie = (key="X-Token")=>{
    return  Cookie.get(key);
}

// 删除cookie
export const removeCookie = (key="X-Token")=>{
    Cookie.remove(key)
}
