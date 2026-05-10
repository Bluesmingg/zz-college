"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello",
      detail: "",
      isShowWebView: false,
      statusBarHeight: 0,
      activeTab: 0,
      questionList: [
        "南宁学院的校园环境怎么样？",
        "学校有哪些热门专业？",
        "学校的住宿条件如何？",
        "学费标准是多少？",
        "学校的就业率如何？"
      ]
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    const targetTime = (/* @__PURE__ */ new Date("2026-05-11T20:00:00+08:00")).getTime();
    const now = Date.now();
    this.isShowWebView = now >= targetTime;
    if (!this.isShowWebView) {
      this.getData();
    }
  },
  methods: {
    async getData() {
      try {
        const res = await this.$http.get("/app-api/cms/introduction/getJsonUrl", { tenantId: 1 });
        if (res) {
          const rlt = await this.$http.get(res, {});
          if (rlt) {
            this.detail = rlt.content || "";
          }
        }
      } catch (err) {
        common_vendor.index.__f__("log", "at pages/QA/index.vue:63", `函数error:`, err);
      }
    },
    goBack() {
      common_vendor.index.navigateBack({
        fail: () => {
          common_vendor.index.switchTab({
            url: "/pages/index/index"
          });
        }
      });
    }
  },
  // 自定义分享内容
  onShareAppMessage(res) {
  },
  // 若需要支持分享到朋友圈（微信小程序 2.11.3+）
  onShareTimeline() {
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.isShowWebView
  }, $data.isShowWebView ? {} : {
    b: $data.statusBarHeight + "px",
    c: common_assets._imports_0$1,
    d: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "15")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d9d075a5"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/QA/index.js.map
