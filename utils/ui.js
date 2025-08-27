// utils/ui.js
/**
 * 显示加载中提示
 * @param {string} title - 提示文字
 */
export const showLoading = (title = '加载中...') => {
  uni.showLoading({
    title,
    mask: true
  });
};

/**
 * 隐藏加载中提示
 */
export const hideLoading = () => {
  uni.hideLoading();
};

/**
 * 显示提示框
 * @param {string} title - 提示文字
 * @param {string} [icon='none'] - 图标，可选值：success/error/warning/info/none
 * @param {number} [duration=2000] - 显示时长
 */
export const showToast = (title, icon = 'none', duration = 2000) => {
  // 映射错误图标
  const iconMap = {
    success: 'success',
    error: 'none', // 小程序没有error图标，使用none并自定义样式
    warning: 'none',
    info: 'none',
    none: 'none'
  };
  
  uni.showToast({
    title,
    icon: 'none',
    duration,
    mask: true,
    // 如果是错误图标，自定义样式
    // image: icon === 'error' ? 'error' : 'error'
  });
};    