"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      vrUrl: "https://www.720yun.com/t/bfcjOOsyry7?from=singlemessage&isappinstalled=1&pano_id=3167555",
      qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + encodeURIComponent("https://www.720yun.com/t/bfcjOOsyry7?from=singlemessage&isappinstalled=1&pano_id=3167555")
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom;
    } else {
      this.bottomSafeHeight = 0;
    }
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack({
        fail: () => {
          common_vendor.index.switchTab({ url: "/pages/index/index" });
        }
      });
    },
    // 复制链接并提示打开浏览器
    copyAndOpen() {
      common_vendor.index.setClipboardData({
        data: this.vrUrl,
        success: () => {
          common_vendor.index.showModal({
            title: "链接已复制",
            content: "请打开手机浏览器，在地址栏粘贴链接访问全景校园",
            showCancel: false,
            confirmText: "我知道了"
          });
        }
      });
    },
    // 预览二维码
    previewQR() {
      common_vendor.index.previewImage({
        urls: [this.qrCodeUrl],
        current: this.qrCodeUrl
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "d8"),
    d: common_assets._imports_1$1,
    e: $data.qrCodeUrl,
    f: common_vendor.o((...args) => $options.previewQR && $options.previewQR(...args), "87"),
    g: common_vendor.o((...args) => $options.copyAndOpen && $options.copyAndOpen(...args), "18"),
    h: $data.bottomSafeHeight + "px"
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-31cc35e7"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/panorama/index.js.map
