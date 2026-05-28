import { getCurrentInstance } from 'vue'

/**
 * 根据用户名获取用户角色信息
 * 
 * 此函数通过发送HTTP请求到后端API，以获取与特定用户账号关联的角色信息
 * 它主要负责处理用户角色查询的网络通信部分
 * 
 * @param data 包含用户账号信息的对象
 * @returns Promise 对象，解析为用户角色信息
 */
export function getUserRoleInfo(data: { account: string; }) {
  // 获取当前实例的代理对象，用于访问axios实例
  // @ts-ignore
  const { proxy } = getCurrentInstance()
  // 发送GET请求到指定URL，携带用户账号作为查询参数
  return proxy.$axios({
    url: '/api/api/s/sys/sysRole/findRoleByUserId',
    method: 'get',
    params: {
      account: data.account,
    }
  })
}