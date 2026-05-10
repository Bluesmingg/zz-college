"use strict";
const common_vendor = require("../common/vendor.js");
const showLoading = (title = "加载中...") => {
  common_vendor.index.showLoading({
    title,
    mask: true
  });
};
const hideLoading = () => {
  common_vendor.index.hideLoading();
};
const showToast = (title, icon = "none", duration = 2e3) => {
  common_vendor.index.showToast({
    title,
    icon: "none",
    duration,
    mask: true
    // 如果是错误图标，自定义样式
    // image: icon === 'error' ? 'error' : 'error'
  });
};
exports.hideLoading = hideLoading;
exports.showLoading = showLoading;
exports.showToast = showToast;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/ui.js.map
