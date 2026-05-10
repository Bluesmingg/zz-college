"use strict";
const utils_common = require("../../utils/common.js");
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {};
  },
  methods: {
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 1e3)
  },
  // 自定义分享内容
  onShareAppMessage(res) {
  },
  // 若需要支持分享到朋友圈（微信小程序 2.11.3+）
  onShareTimeline() {
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {};
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a41149ed"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/notice/index.js.map
