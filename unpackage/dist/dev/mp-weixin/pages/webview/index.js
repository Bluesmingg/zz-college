"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello",
      src: ""
    };
  },
  onLoad(options) {
    this.src = options.src;
  },
  methods: {
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
      common_vendor.index.__f__("log", "at pages/webview/index.vue:20", "原谅：", txt);
    }, 300)
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.src
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a96d96f3"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/webview/index.js.map
