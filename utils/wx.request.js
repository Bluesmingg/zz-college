// utils/request.js
import { showLoading, hideLoading, showToast } from '@/utils/ui'; // 自定义UI工具

// 环境配置
const ENV_CONFIG = {
  development: 'https://app.gxhuizhao.com',
  production: 'https://app.gxhuizhao.com',
  // development: 'http://10.126.126.2:48080',
  // production: 'http://10.126.126.2:48080',
};
// 当前环境的baseURL
const baseURL = ENV_CONFIG[process.env.NODE_ENV || 'development'];

// 全局请求配置
const defaultConfig = {
  baseURL,
  method: 'GET',
  header: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  },
  timeout: 100000,
  showLoading: true,
  loadingTitle: '加载中...'
};

// 标记是否正在登录中，防止重复调用
let isLoggingIn = false;
// 等待登录的队列
let loginQueue = [];
// 全局loading计数器，防止多个请求导致loading闪烁
let loadingCount = 0;

/**
 * 封装uni.request
 * @param {Object} options - 请求配置
 * @param {string} options.url - 请求URL
 * @param {string} [options.method='GET'] - 请求方法
 * @param {Object} [options.data] - 请求数据
 * @param {Object} [options.header] - 请求头
 * @param {boolean} [options.showLoading=true] - 是否显示加载中提示
 * @param {string} [options.loadingTitle='加载中...'] - 加载中提示文字
 * @param {boolean} [options.needToken=true] - 是否需要token
 * @returns {Promise<Object>} - 返回Promise对象
 */
const request = async (options) => {
  // 合并配置
  const config = { ...defaultConfig, ...options };
  
  // 防止无限重试
  config._retryCount = config._retryCount || 0;
  if (config._retryCount > 2) {
    // 静默处理，不打印错误，不弹toast
    return Promise.reject({ code: -1, msg: '重试次数超过限制' });
  }
  
  // 请求拦截 - 显示loading（使用计数器防止闪烁）
  if (config.showLoading) {
    loadingCount++;
    if (loadingCount === 1) {
      showLoading(config.loadingTitle);
    }
  }
  
  let token = uni.getStorageSync('USER_TOKEN')
  
  // 如果正在登录中，把请求加入队列等待
  if (isLoggingIn && !config.noToken) {
    return new Promise((resolve, reject) => {
      loginQueue.push({ resolve, reject, options });
    });
  }
  
  // 如果是 noToken 请求，不处理 token
  if (!config.noToken) {
    // 如果token过期，续期token
    if (token) {
      const currentTime = Date.now()
      const expirTime = uni.getStorageSync('USER_TOKEN_EXPIR_TIME')
      console.log('Token 过期检查：', currentTime - expirTime, 'ms')
      if (currentTime - expirTime > -10000) {
        // Token 即将过期或已过期，直接重新登录
        await wxLogin()
        token = uni.getStorageSync('USER_TOKEN') || ''
      }
    }
    
    // 没有 token 且需要 token
    if (!token) {
      const newToken = await wxLogin()
      token = newToken || uni.getStorageSync('USER_TOKEN') || ''
    }
    
    // 后端需要 Bearer 前缀
    config.header.Authorization = `Bearer ${token}`;
  }
  console.log('设置 Authorization:', config.header.Authorization && config.header.Authorization.substring ? config.header.Authorization.substring(0, 50) + '...' : '(无)')
  
  
  // 构建完整URL
  const fullURL = config.url && config.url.startsWith('http') 
    ? config.url 
    : `${config.baseURL}${config.url}`;
    
  config.header['tenant-id'] = 167
  config.header['appid'] = 'wx3e3eb42279f63bda'
  
  // 只有 code2Session 请求才把 code 放在 header 里
  if (config.code && config.url && config.url.includes('/app-api/cms/wx/code2Session')) {
    config.header['code'] = config.code
  }
  
  // 调试：打印所有 header
  console.log('请求 header 详情:', JSON.stringify(config.header))
  if (config.code) config.header['code'] = config.code
  
  // GET 请求如果 data 是空对象，就不传 data
  const dataKeys = Object.keys(config.data || {})
  const requestData = config.method === 'GET' && dataKeys.length === 0 
    ? undefined 
    : config.data
  
  console.log('请求URL：', fullURL)
  console.log('请求方法：', config.method)
  console.log('config.data：', config.data)
  console.log('dataKeys.length：', dataKeys.length)
  console.log('requestData：', requestData)
  console.log('请求header：', config.header)
  console.log('------------------------')
  
  return new Promise((resolve, reject) => {
    uni.request({
      url: fullURL,
      method: config.method,
      data: requestData,
      header: config.header,
      timeout: config.timeout,
      success: (res) => {
        // 隐藏loading（使用计数器）
        if (config.showLoading) {
          loadingCount--;
          if (loadingCount <= 0) {
            loadingCount = 0;
            hideLoading();
          }
        }
        
        // 处理响应
        const { statusCode, data } = res;
        console.log('响应', res)
        
        // HTTP状态码判断
        if (statusCode >= 200 && statusCode < 300) {
          // 业务状态码判断（根据后端实际返回结构调整）
          const code = data.code || 200;
          const msg = data.msg || data.message || '操作成功';
          
          console.log('响应 code:', code, 'msg:', msg)
          
          if (code === 0 || code === 200) {
            // 成功响应
            resolve(data.data || data.result || data || '');
          } else if ((code === 401 || msg.includes('token') || msg.includes('Token') || msg.includes('过期')) && !config.noToken) {
            // Token 过期，重新登录并重试（但 noToken 的请求不重试，避免死循环）
            console.log('Token 无效，尝试重新登录...重试次数:', config._retryCount, 'url:', config.url)
            
            // 检查本地是否有有效token（区分首次加载和token过期）
            const token = uni.getStorageSync('USER_TOKEN')
            const expirTime = uni.getStorageSync('USER_TOKEN_EXPIR_TIME')
            const hasValidToken = token && expirTime && Date.now() < expirTime
            
            if (config._retryCount >= 1) {
              // 最多重试一次，避免死循环
              console.log('已达最大重试次数，不再重试，静默处理')
              // 任何情况下都不弹登录失败toast，让业务代码自己处理
              reject({ code, msg });
              return;
            }
            
            config._retryCount++;
            handleTokenExpired().then((newToken) => {
              if (newToken) {
                console.log('重新登录成功，重试请求:', config.url)
                // 重新发起请求，带重试计数，保留silent参数，并隐藏loading
                request({ ...options, _retryCount: config._retryCount, showLoading: false, silent: config.silent }).then(resolve).catch(reject);
              } else {
                // 重新登录失败，静默处理，不弹toast
                console.log('重新登录失败，静默处理:', config.url)
                reject({ code, msg });
              }
            });
          } else {
            // 业务错误
            if (!config.silent) {
              showToast(msg, 'error');
            }
            reject({ code, msg });
          }
        } else {
          // HTTP错误
          handleHttpError(statusCode, res.data, config.silent);
          reject({ code: statusCode, msg: `请求错误 ${statusCode}` });
        }
      },
      fail: (err) => {
        // 隐藏loading（使用计数器）
        if (config.showLoading) {
          loadingCount--;
          if (loadingCount <= 0) {
            loadingCount = 0;
            hideLoading();
          }
        }
        
        // 网络错误
        handleNetworkError(err, config.silent);
        reject({ code: -1, msg: '网络连接失败' });
      }
    });
  });
};

// 处理 token 过期
const handleTokenExpired = async () => {
  console.log('handleTokenExpired: 开始处理 token 过期')
  // 尝试重新登录获取新 token
  const newToken = await wxLogin()
  if (newToken) {
    console.log('handleTokenExpired: 获取新 token 成功')
    // 处理等待队列
    processLoginQueue()
    return newToken
  } else {
    // 获取失败，清除旧 token，但不抛错误（避免弹toast）
    console.log('handleTokenExpired: 获取新 token 失败，清除旧token')
    uni.removeStorageSync('USER_TOKEN')
    uni.removeStorageSync('USER_TOKEN_EXPIR_TIME')
    return null
  }
};

// 处理登录队列
const processLoginQueue = () => {
  const queue = [...loginQueue];
  loginQueue = [];
  queue.forEach(item => {
    request(item.options).then(item.resolve).catch(item.reject);
  });
};

// HTTP错误处理
const handleHttpError = (statusCode, data, silent = false) => {
  if (silent) return; // silent模式不弹toast
  console.error(`HTTP错误 ${statusCode}:`, data);
  let msg = '请求失败';
  
  switch (statusCode) {
    case 400: msg = '参数错误'; break;
    case 401: msg = '未授权，请登录'; break;
    case 403: msg = '拒绝访问'; break;
    case 404: msg = '请求地址不存在'; break;
    case 500: msg = '服务器内部错误'; break;
    default: msg = `错误 ${statusCode}`;
  }
  
  showToast(msg, 'error');
};

// 网络错误处理
const handleNetworkError = (err, silent = false) => {
  if (silent) return; // silent模式不弹toast
  console.error('网络错误:', err);
  showToast('网络连接失败，请检查网络设置', 'error');
};

// 常用请求方法封装
const get = (url, data = {}, options = {}) => {
  return request({ ...options, url, method: 'GET', data });
};

const post = (url, data = {}, options = {}) => {
  return request({ ...options, url, method: 'POST', data });
};

const put = (url, data = {}, options = {}) => {
  return request({ ...options, url, method: 'PUT', data });
};

const del = (url, data = {}, options = {}) => {
  return request({ ...options, url, method: 'DELETE', data });
};

// 微信登录获取 token
// 设计原则：首次加载时不应该打扰用户，所以登录失败完全静默，不抛错误
const wxLogin = () => {
  return new Promise((resolve, reject) => {
    // 如果正在登录中，等待
    if (isLoggingIn) {
      console.log('wxLogin: 登录进行中，加入等待队列')
      const checkInterval = setInterval(() => {
        if (!isLoggingIn) {
          clearInterval(checkInterval);
          const token = uni.getStorageSync('USER_TOKEN')
          if (token) {
            resolve(token);
          } else {
            // 静默处理，不reject，避免弹toast
            resolve(null);
          }
        }
      }, 100);
      return;
    }
    
    isLoggingIn = true;
    console.log('wxLogin: 开始登录')
    
    // #ifdef MP-WEIXIN
    uni.login({
      provider: 'weixin',
      success: async (res) => {
        console.log('微信登录成功，获取 code:', res.code)
        try {
          // code 放在 data 里传递给后端，不显示loading
          const rlt = await get('/app-api/cms/wx/code2Session', { code: res.code }, { code: res.code, noToken: true, showLoading: false })
          console.log('code2Session 返回:', rlt)
          
          // 提取 token 和 expire
          let token = ''
          let expire = 30
          
          if (typeof rlt === 'string') {
            token = rlt
          } else if (rlt && typeof rlt === 'object') {
            token = rlt.token || rlt.accessToken || rlt.access_token || rlt.data || rlt.result || ''
            expire = rlt.expire || rlt.expiresIn || rlt.expires_in || rlt.expiry || 30
          }
          
          if (token && token.length > 5) {
            uni.setStorageSync('USER_TOKEN', token)
            const expireTime = Date.now() + expire * 60 * 1000
            uni.setStorageSync('USER_TOKEN_EXPIR_TIME', expireTime)
            console.log('微信登录获取 token 成功')
            isLoggingIn = false;
            resolve(token)
          } else {
            // 获取token失败，静默处理
            console.log('wxLogin: 未获取到有效token，静默处理')
            isLoggingIn = false;
            resolve(null)
          }
        } catch (err) {
          // 请求失败，静默处理，不抛错误
          console.log('wxLogin: code2Session请求失败，静默处理')
          isLoggingIn = false;
          resolve(null)
        }
      },
      fail: (err) => {
        // 微信登录失败，静默处理
        console.log('wxLogin: 微信登录失败，静默处理')
        isLoggingIn = false;
        resolve(null)
      }
    })
    // #endif
    
    // #ifndef MP-WEIXIN
    console.log('非微信小程序环境，跳过微信登录')
    isLoggingIn = false;
    resolve(null)
    // #endif
  })
}

export default {
  request, get, post, put, del, wxLogin
}; 
