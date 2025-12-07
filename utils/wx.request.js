// utils/request.js
import { showLoading, hideLoading, showToast } from '@/utils/ui'; // 自定义UI工具

// 环境配置
const ENV_CONFIG = {
  development: 'https://chuantou.e-travelnote.com',
  production: 'https://chuantou.e-travelnote.com',
  // development: 'https://app.gxhuizhao.com',
  // production: 'https://app.gxhuizhao.com',
  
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
  // console.log('所有配置', config)
  // 请求拦截 - 显示loading
  if (config.showLoading) {
    showLoading(config.loadingTitle);
  }
  let token = uni.getStorageSync('USER_TOKEN')
  // 如果token过期，续期token
  if (token) {
	const currentTime = Date.now()
	const expirTime =  uni.getStorageSync('USER_TOKEN_EXPIR_TIME')
	console.log('过期：', currentTime - expirTime, currentTime - expirTime > -10000 && !config.noToken)
	if (currentTime - expirTime > -10000 && !config.noToken) {
		await wxLogin()
	}
  }
  // meiyou token
  console.log('0000', !token, !config.noToken)
  if (!token && !config.noToken) {
	await wxLogin()
  }
	token = uni.getStorageSync('USER_TOKEN') || ''
  config.header.Authorization = `Bearer ${token}`;
  // 请求拦截 - 添加token
  // if (config.needToken !== false) {
  //   const token = uni.getStorageSync('token');
  //   if (token) {
  //     config.header.Authorization = `Bearer ${token}`;
  //   } else {
		// // await wxLogin()
  //     // 无token时的处理
  //     if (config.needToken === 'required') {
  //       hideLoading();
  //       return Promise.reject({ code: 401, msg: '请先登录' });
  //     }
  //   }
  // }
  // 构建完整URL
  const fullURL = config.url && config.url.startsWith('http') 
    ? config.url 
    : `${config.baseURL}${config.url}`;
  // config.header.Authorization = ``;
  // config.header['tenant-id'] = 164
  config.header['tenant-id'] = 1
  if (config.code) config.header['code'] = config.code
  
  	  console.log('接口：', fullURL, '--', token || '')
  return new Promise((resolve, reject) => {
    uni.request({
      url: fullURL,
      method: config.method,
      data: config.data,
      header: config.header,
      timeout: config.timeout,
      success: (res) => {
        // 隐藏loading
        if (config.showLoading) {
          hideLoading();
        }
        
        // 处理响应
        const { statusCode, data } = res;
        console.log('响应', res)
        // HTTP状态码判断
        if (statusCode >= 200 && statusCode < 300) {
          // 业务状态码判断（根据后端实际返回结构调整）
          const code = data.code || 200;
          const msg = data.msg || data.message || '操作成功';
          
          if (code === 200) {
            // 成功响应
            resolve(data.data || data.result || data || '');
          } else {
            // 业务错误
            handleBusinessError(code, msg);
            reject({ code, msg });
          }
        } else {
          // HTTP错误
          handleHttpError(statusCode, res.data);
          reject({ code: statusCode, msg: `请求错误 ${statusCode}` });
        }
      },
      fail: (err) => {
        // 隐藏loading
        if (config.showLoading) {
          hideLoading();
        }
        
        // 网络错误
        handleNetworkError(err);
        reject({ code: -1, msg: '网络连接失败' });
      }
    });
  });
};

// HTTP错误处理
const handleHttpError = (statusCode, data) => {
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

// 业务错误处理
const handleBusinessError = (code, msg) => {
  console.error(`业务错误 ${code}:`, msg);
  
  // 特殊业务错误处理
  if (code === 401) {
    // token过期，跳转到登录页
    // uni.navigateTo({ url: '/pages/login/login' });
  }
  
  showToast(msg, 'error');
};

// 网络错误处理
const handleNetworkError = (err) => {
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
const wxLogin = () => {
	return new Promise((resolve, reject) => {
		uni.login({
			success: async (res) => {
				let { code } = res
				// uni.setStorageSync('WX_CODE', code)
				const rlt = await get('/app-api/cms/wx/code2Session', {}, { code, noToken: true })
				let { token, expire } = rlt
				uni.setStorageSync('USER_TOKEN', token)
				uni.setStorageSync('USER_TOKEN_EXPIR_TIME', Date.now() + expire * 60 * 1000)
				setTimeout(()=>{
					resolve()
				}, 200)
			},
			fail: err => {
				reject()
				console.log(err)
			}
		})
	}) 
}
const refreshToken = () => {
	return new Promise(async (resolve, reject) => {
		const rlt = await get('/app-api/cms/wx/refreshToken', {}, {noToken: true})
		if (rlt) {
			let { token, expire } = rlt
			uni.setStorageSync('USER_TOKEN', token)
			uni.setStorageSync('USER_TOKEN_EXPIR_TIME', Date.now() + expire * 60 * 1000)
			resolve()
		} else {
			reject()
		}
	})
}
export default {
	request, get, post, put, del
}; 
   