// utils/axios.js
import axios from 'axios';

// 环境配置
const ENV_CONFIG = {
  // development: 'http://10.126.126.2:48080',
  development: 'https://app.gxhuizhao.com',
  production: 'https://app.gxhuizhao.com',
};

// 当前环境的baseURL
const baseURL = ENV_CONFIG[process.env.NODE_ENV || 'development'];

// 创建 axios 实例
const axiosInstance = axios.create({
  baseURL: baseURL, // 根据环境自动切换
  timeout: 5000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器
axiosInstance.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    // 例如：添加统一的请求头
    config.headers['Authorization'] = `Bearer dd93f79a-1478-4aa9-9c81-728dee042ea3`;
	config.headers['tenant-id'] = 167
    return config;
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);

// 响应拦截器
axiosInstance.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    return response.data; // 直接返回响应数据
  },
  (error) => {
    // 对响应错误做点什么
    if (error.response) {
      // 请求已发出，但服务器响应的状态码不在 2xx 范围内
      console.error('Response Error:', error.response);
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      console.error('Request Error:', error.request);
    } else {
      // 发送请求时出了点问题
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// 封装通用请求方法
const request = (url, data = {}, method = 'GET') => {
  return axiosInstance({
    url,
    method,
    data: method.toUpperCase() === 'POST' ? data : null,
    params: method.toUpperCase() === 'GET' ? data : null
  });
};

export default request;