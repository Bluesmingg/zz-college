"use strict";
const common_vendor = require("../common/vendor.js");
const utils_ui = require("./ui.js");
const ENV_CONFIG = {
  development: "https://app.gxhuizhao.com",
  production: "https://app.gxhuizhao.com"
  // development: 'http://10.126.126.2:48080',
  // production: 'http://10.126.126.2:48080',
};
const baseURL = ENV_CONFIG["development"];
const defaultConfig = {
  baseURL,
  method: "GET",
  header: {
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest"
  },
  timeout: 1e5,
  showLoading: true,
  loadingTitle: "加载中..."
};
let isLoggingIn = false;
let loginQueue = [];
let loadingCount = 0;
const request = async (options) => {
  const config = { ...defaultConfig, ...options };
  config._retryCount = config._retryCount || 0;
  if (config._retryCount > 2) {
    return Promise.reject({ code: -1, msg: "重试次数超过限制" });
  }
  if (config.showLoading) {
    loadingCount++;
    if (loadingCount === 1) {
      utils_ui.showLoading(config.loadingTitle);
    }
  }
  let token = common_vendor.index.getStorageSync("USER_TOKEN");
  if (isLoggingIn && !config.noToken) {
    return new Promise((resolve, reject) => {
      loginQueue.push({ resolve, reject, options });
    });
  }
  if (!config.noToken) {
    if (token) {
      const currentTime = Date.now();
      const expirTime = common_vendor.index.getStorageSync("USER_TOKEN_EXPIR_TIME");
      common_vendor.index.__f__("log", "at utils/wx.request.js:80", "Token 过期检查：", currentTime - expirTime, "ms");
      if (currentTime - expirTime > -1e4) {
        await wxLogin();
        token = common_vendor.index.getStorageSync("USER_TOKEN") || "";
      }
    }
    if (!token) {
      const newToken = await wxLogin();
      token = newToken || common_vendor.index.getStorageSync("USER_TOKEN") || "";
    }
    config.header.Authorization = `Bearer ${token}`;
  }
  common_vendor.index.__f__("log", "at utils/wx.request.js:97", "设置 Authorization:", config.header.Authorization && config.header.Authorization.substring ? config.header.Authorization.substring(0, 50) + "..." : "(无)");
  const fullURL = config.url && config.url.startsWith("http") ? config.url : `${config.baseURL}${config.url}`;
  config.header["tenant-id"] = 167;
  config.header["appid"] = "wx3e3eb42279f63bda";
  if (config.code && config.url && config.url.includes("/app-api/cms/wx/code2Session")) {
    config.header["code"] = config.code;
  }
  common_vendor.index.__f__("log", "at utils/wx.request.js:114", "请求 header 详情:", JSON.stringify(config.header));
  if (config.code)
    config.header["code"] = config.code;
  const dataKeys = Object.keys(config.data || {});
  const requestData = config.method === "GET" && dataKeys.length === 0 ? void 0 : config.data;
  common_vendor.index.__f__("log", "at utils/wx.request.js:123", "请求URL：", fullURL);
  common_vendor.index.__f__("log", "at utils/wx.request.js:124", "请求方法：", config.method);
  common_vendor.index.__f__("log", "at utils/wx.request.js:125", "config.data：", config.data);
  common_vendor.index.__f__("log", "at utils/wx.request.js:126", "dataKeys.length：", dataKeys.length);
  common_vendor.index.__f__("log", "at utils/wx.request.js:127", "requestData：", requestData);
  common_vendor.index.__f__("log", "at utils/wx.request.js:128", "请求header：", config.header);
  common_vendor.index.__f__("log", "at utils/wx.request.js:129", "------------------------");
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: fullURL,
      method: config.method,
      data: requestData,
      header: config.header,
      timeout: config.timeout,
      success: (res) => {
        if (config.showLoading) {
          loadingCount--;
          if (loadingCount <= 0) {
            loadingCount = 0;
            utils_ui.hideLoading();
          }
        }
        const { statusCode, data } = res;
        common_vendor.index.__f__("log", "at utils/wx.request.js:150", "响应", res);
        if (statusCode >= 200 && statusCode < 300) {
          const code = data.code || 200;
          const msg = data.msg || data.message || "操作成功";
          common_vendor.index.__f__("log", "at utils/wx.request.js:158", "响应 code:", code, "msg:", msg);
          if (code === 0 || code === 200) {
            resolve(data.data || data.result || data || "");
          } else if ((code === 401 || msg.includes("token") || msg.includes("Token") || msg.includes("过期")) && !config.noToken) {
            common_vendor.index.__f__("log", "at utils/wx.request.js:165", "Token 无效，尝试重新登录...重试次数:", config._retryCount, "url:", config.url);
            common_vendor.index.getStorageSync("USER_TOKEN");
            common_vendor.index.getStorageSync("USER_TOKEN_EXPIR_TIME");
            if (config._retryCount >= 1) {
              common_vendor.index.__f__("log", "at utils/wx.request.js:174", "已达最大重试次数，不再重试，静默处理");
              reject({ code, msg });
              return;
            }
            config._retryCount++;
            handleTokenExpired().then((newToken) => {
              if (newToken) {
                common_vendor.index.__f__("log", "at utils/wx.request.js:183", "重新登录成功，重试请求:", config.url);
                request({ ...options, _retryCount: config._retryCount, showLoading: false, silent: config.silent }).then(resolve).catch(reject);
              } else {
                common_vendor.index.__f__("log", "at utils/wx.request.js:188", "重新登录失败，静默处理:", config.url);
                reject({ code, msg });
              }
            });
          } else {
            if (!config.silent) {
              utils_ui.showToast(msg, "error");
            }
            reject({ code, msg });
          }
        } else {
          handleHttpError(statusCode, res.data, config.silent);
          reject({ code: statusCode, msg: `请求错误 ${statusCode}` });
        }
      },
      fail: (err) => {
        if (config.showLoading) {
          loadingCount--;
          if (loadingCount <= 0) {
            loadingCount = 0;
            utils_ui.hideLoading();
          }
        }
        handleNetworkError(err, config.silent);
        reject({ code: -1, msg: "网络连接失败" });
      }
    });
  });
};
const handleTokenExpired = async () => {
  common_vendor.index.__f__("log", "at utils/wx.request.js:225", "handleTokenExpired: 开始处理 token 过期");
  const newToken = await wxLogin();
  if (newToken) {
    common_vendor.index.__f__("log", "at utils/wx.request.js:229", "handleTokenExpired: 获取新 token 成功");
    processLoginQueue();
    return newToken;
  } else {
    common_vendor.index.__f__("log", "at utils/wx.request.js:235", "handleTokenExpired: 获取新 token 失败，清除旧token");
    common_vendor.index.removeStorageSync("USER_TOKEN");
    common_vendor.index.removeStorageSync("USER_TOKEN_EXPIR_TIME");
    return null;
  }
};
const processLoginQueue = () => {
  const queue = [...loginQueue];
  loginQueue = [];
  queue.forEach((item) => {
    request(item.options).then(item.resolve).catch(item.reject);
  });
};
const handleHttpError = (statusCode, data, silent = false) => {
  if (silent)
    return;
  common_vendor.index.__f__("error", "at utils/wx.request.js:254", `HTTP错误 ${statusCode}:`, data);
  let msg = "请求失败";
  switch (statusCode) {
    case 400:
      msg = "参数错误";
      break;
    case 401:
      msg = "未授权，请登录";
      break;
    case 403:
      msg = "拒绝访问";
      break;
    case 404:
      msg = "请求地址不存在";
      break;
    case 500:
      msg = "服务器内部错误";
      break;
    default:
      msg = `错误 ${statusCode}`;
  }
  utils_ui.showToast(msg, "error");
};
const handleNetworkError = (err, silent = false) => {
  if (silent)
    return;
  common_vendor.index.__f__("error", "at utils/wx.request.js:272", "网络错误:", err);
  utils_ui.showToast("网络连接失败，请检查网络设置", "error");
};
const get = (url, data = {}, options = {}) => {
  return request({ ...options, url, method: "GET", data });
};
const post = (url, data = {}, options = {}) => {
  return request({ ...options, url, method: "POST", data });
};
const put = (url, data = {}, options = {}) => {
  return request({ ...options, url, method: "PUT", data });
};
const del = (url, data = {}, options = {}) => {
  return request({ ...options, url, method: "DELETE", data });
};
const wxLogin = () => {
  return new Promise((resolve, reject) => {
    if (isLoggingIn) {
      common_vendor.index.__f__("log", "at utils/wx.request.js:299", "wxLogin: 登录进行中，加入等待队列");
      const checkInterval = setInterval(() => {
        if (!isLoggingIn) {
          clearInterval(checkInterval);
          const token = common_vendor.index.getStorageSync("USER_TOKEN");
          if (token) {
            resolve(token);
          } else {
            resolve(null);
          }
        }
      }, 100);
      return;
    }
    isLoggingIn = true;
    common_vendor.index.__f__("log", "at utils/wx.request.js:316", "wxLogin: 开始登录");
    common_vendor.index.login({
      provider: "weixin",
      success: async (res) => {
        common_vendor.index.__f__("log", "at utils/wx.request.js:322", "微信登录成功，获取 code:", res.code);
        try {
          const rlt = await get("/app-api/cms/wx/code2Session", { code: res.code }, { code: res.code, noToken: true, showLoading: false });
          common_vendor.index.__f__("log", "at utils/wx.request.js:326", "code2Session 返回:", rlt);
          let token = "";
          let expire = 30;
          if (typeof rlt === "string") {
            token = rlt;
          } else if (rlt && typeof rlt === "object") {
            token = rlt.token || rlt.accessToken || rlt.access_token || rlt.data || rlt.result || "";
            expire = rlt.expire || rlt.expiresIn || rlt.expires_in || rlt.expiry || 30;
          }
          if (token && token.length > 5) {
            common_vendor.index.setStorageSync("USER_TOKEN", token);
            const expireTime = Date.now() + expire * 60 * 1e3;
            common_vendor.index.setStorageSync("USER_TOKEN_EXPIR_TIME", expireTime);
            common_vendor.index.__f__("log", "at utils/wx.request.js:343", "微信登录获取 token 成功");
            isLoggingIn = false;
            resolve(token);
          } else {
            common_vendor.index.__f__("log", "at utils/wx.request.js:348", "wxLogin: 未获取到有效token，静默处理");
            isLoggingIn = false;
            resolve(null);
          }
        } catch (err) {
          common_vendor.index.__f__("log", "at utils/wx.request.js:354", "wxLogin: code2Session请求失败，静默处理");
          isLoggingIn = false;
          resolve(null);
        }
      },
      fail: (err) => {
        common_vendor.index.__f__("log", "at utils/wx.request.js:361", "wxLogin: 微信登录失败，静默处理");
        isLoggingIn = false;
        resolve(null);
      }
    });
  });
};
const request$1 = {
  request,
  get,
  post,
  put,
  del,
  wxLogin
};
exports.request = request$1;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/wx.request.js.map
