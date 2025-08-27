"use strict";
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}
exports.throttle = throttle;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/common.js.map
