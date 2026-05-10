"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      navBarHeight: 44
    };
  },
  onLoad() {
    const headerInfo = common_vendor.index.getStorageSync("headerInfo") || {};
    this.statusBarHeight = headerInfo.statusBarHeight || 0;
    this.navBarHeight = headerInfo.navBarHeight || 44;
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "d6"),
    c: $data.statusBarHeight + "px",
    d: $data.statusBarHeight + $data.navBarHeight + "px"
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-dd75091a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/agreement/index.js.map
