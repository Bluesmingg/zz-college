"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 20,
      videoUrl: "",
      title: ""
    };
  },
  onLoad(options) {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    if (options.url) {
      this.videoUrl = decodeURIComponent(options.url);
    }
    if (options.title) {
      this.title = decodeURIComponent(options.title);
    }
    common_vendor.index.__f__("log", "at pages/video/player.vue:60", "视频播放页面加载:", {
      url: this.videoUrl,
      title: this.title
    });
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack({
        fail: () => {
          common_vendor.index.switchTab({ url: "/pages/index/index" });
        }
      });
    },
    onVideoError(e) {
      common_vendor.index.__f__("error", "at pages/video/player.vue:74", "视频播放错误:", e);
      common_vendor.index.showToast({ title: "视频播放失败", icon: "none" });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "74"),
    d: $data.title
  }, $data.title ? {
    e: common_vendor.t($data.title)
  } : {}, {
    f: $data.videoUrl
  }, $data.videoUrl ? {
    g: $data.videoUrl,
    h: common_vendor.o((...args) => $options.onVideoError && $options.onVideoError(...args), "68")
  } : {}, {
    i: $data.title
  }, $data.title ? {
    j: common_vendor.t($data.title)
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-58e3b863"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/video/player.js.map
