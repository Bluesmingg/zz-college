"use strict";
const common_vendor = require("../common/vendor.js");
const utils_ui = require("./ui.js");
const ENV_CONFIG = {
  // development: 'http://chuantou.e-travelnote.com',
  // production: 'http://chuantou.e-travelnote.com',
  development: "https://app.gxhuizhao.com",
  production: "https://app.gxhuizhao.com"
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
const request = async (options) => {
  const config = { ...defaultConfig, ...options };
  if (config.showLoading) {
    utils_ui.showLoading(config.loadingTitle);
  }
  let token = common_vendor.index.getStorageSync("USER_TOKEN");
  if (token) {
    const currentTime = Date.now();
    const expirTime = common_vendor.index.getStorageSync("USER_TOKEN_EXPIR_TIME");
    common_vendor.index.__f__("log", "at utils/wx.request.js:54", "过期：", currentTime - expirTime, currentTime - expirTime > -1e4 && !config.noToken);
    if (currentTime - expirTime > -1e4 && !config.noToken) {
      await wxLogin();
    }
  }
  if (!token && !config.noToken) {
    await wxLogin();
  }
  token = common_vendor.index.getStorageSync("USER_TOKEN") || "";
  config.header.Authorization = `Bearer ${token}`;
  if (config.needToken !== false) {
    const token2 = common_vendor.index.getStorageSync("token");
    if (token2) {
      config.header.Authorization = `Bearer ${token2}`;
    } else {
      if (config.needToken === "required") {
        utils_ui.hideLoading();
        return Promise.reject({ code: 401, msg: "请先登录" });
      }
    }
  }
  const fullURL = config.url && config.url.startsWith("http") ? config.url : `${config.baseURL}${config.url}`;
  config.header["tenant-id"] = 164;
  if (config.code)
    config.header["code"] = config.code;
  common_vendor.index.__f__("log", "at utils/wx.request.js:85", "接口：", fullURL, "--", token || "");
  return new Promise((resolve, reject) => {
    common_vendor.index.request({
      url: fullURL,
      method: config.method,
      data: config.data,
      header: config.header,
      timeout: config.timeout,
      success: (res) => {
        if (config.showLoading) {
          utils_ui.hideLoading();
        }
        const { statusCode, data } = res;
        common_vendor.index.__f__("log", "at utils/wx.request.js:101", "响应", res);
        if (statusCode >= 200 && statusCode < 300) {
          const code = data.code || 200;
          const msg = data.msg || data.message || "操作成功";
          if (code === 200) {
            resolve(data.data || data.result || data || "");
          } else {
            handleBusinessError(code, msg);
            reject({ code, msg });
          }
        } else {
          handleHttpError(statusCode, res.data);
          reject({ code: statusCode, msg: `请求错误 ${statusCode}` });
        }
      },
      fail: (err) => {
        if (config.showLoading) {
          utils_ui.hideLoading();
        }
        handleNetworkError(err);
        reject({ code: -1, msg: "网络连接失败" });
      }
    });
  });
};
const handleHttpError = (statusCode, data) => {
  common_vendor.index.__f__("error", "at utils/wx.request.js:138", `HTTP错误 ${statusCode}:`, data);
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
const handleBusinessError = (code, msg) => {
  common_vendor.index.__f__("error", "at utils/wx.request.js:155", `业务错误 ${code}:`, msg);
  utils_ui.showToast(msg, "error");
};
const handleNetworkError = (err) => {
  common_vendor.index.__f__("error", "at utils/wx.request.js:168", "网络错误:", err);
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
    common_vendor.index.login({
      success: async (res) => {
        let { code } = res;
        const rlt = await get("/app-api/cms/wx/code2Session", {}, { code, noToken: true });
        let { token, expire } = rlt;
        common_vendor.index.setStorageSync("USER_TOKEN", token);
        common_vendor.index.setStorageSync("USER_TOKEN_EXPIR_TIME", Date.now() + expire * 60 * 1e3);
        setTimeout(() => {
          resolve();
        }, 200);
      },
      fail: (err) => {
        reject();
        common_vendor.index.__f__("log", "at utils/wx.request.js:204", err);
      }
    });
  });
};
const request$1 = {
  request,
  get,
  post,
  put,
  del
};
exports.request = request$1;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/wx.request.js.map
