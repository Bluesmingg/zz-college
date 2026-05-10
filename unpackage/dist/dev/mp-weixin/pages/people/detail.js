"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      loading: false,
      personData: {
        title: "",
        imageUrl: "",
        remark: "",
        content: ""
      }
    };
  },
  computed: {
    fullContent() {
      if (!this.personData.content)
        return "";
      return this.formatRichText(this.personData.content);
    }
  },
  async onLoad(options) {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom;
    } else {
      this.bottomSafeHeight = 0;
    }
    const param = decodeURIComponent(options.param || "");
    if (options.title) {
      this.personData.title = decodeURIComponent(options.title);
    }
    if (options.imageUrl) {
      this.personData.imageUrl = decodeURIComponent(options.imageUrl);
    }
    if (options.remark) {
      this.personData.remark = decodeURIComponent(options.remark);
    }
    common_vendor.index.__f__("log", "at pages/people/detail.vue:110", "人物详情页参数:", { param, title: this.personData.title });
    if (param) {
      await this.loadPersonDetail(param);
    }
  },
  methods: {
    async loadPersonDetail(param) {
      this.loading = true;
      try {
        common_vendor.index.__f__("log", "at pages/people/detail.vue:122", "调人物详情接口，参数:", param);
        const res = await this.$http.post("/app-api/cms/ducoment/get_json_url", { param });
        common_vendor.index.__f__("log", "at pages/people/detail.vue:125", "人物详情接口返回:", res);
        let data = res;
        if (typeof res === "string" && res.trim().startsWith("http")) {
          common_vendor.index.__f__("log", "at pages/people/detail.vue:132", "检测到URL，二次请求:", res);
          const cdnRes = await this.$http.get(res);
          data = cdnRes;
        }
        if (typeof data === "object" && data !== null) {
          const possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/people/detail.vue:141", "从字段检测到URL:", possibleUrl);
            const cdnRes = await this.$http.get(possibleUrl);
            data = cdnRes;
          }
        }
        let contentHtml = "";
        if (typeof data === "object" && data !== null) {
          contentHtml = data.content || data.data || data.result || data.text || "";
        } else if (typeof data === "string") {
          contentHtml = data;
        }
        common_vendor.index.__f__("log", "at pages/people/detail.vue:155", "提取的内容:", contentHtml ? contentHtml.substring(0, 200) : "空");
        if (contentHtml) {
          this.personData.content = contentHtml;
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/people/detail.vue:161", "加载人物详情失败:", err);
      } finally {
        this.loading = false;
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
    },
    // 格式化富文本(处理样式)
    formatRichText(html) {
      if (!html)
        return "";
      let content = String(html);
      content = content.replace(/<img/gi, '<img style="max-width: 100%; height: auto;"');
      const forceStyle = "font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 400; font-size: 13px; color: #1A1A1A; line-height: 21px; letter-spacing: 1px; text-indent: 2em; text-align: justify; margin: 10rpx 0;";
      content = content.replace(/<p[^>]*>/gi, `<p style="${forceStyle}">`);
      content = content.replace(/<div[^>]*>/gi, `<div style="${forceStyle}">`);
      content = content.replace(/<span[^>]*>/gi, `<span style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-size: 13px; color: #1A1A1A;">`);
      content = content.replace(/<strong[^>]*>/gi, '<strong style="font-weight: 700; color: #1A1A1A;">');
      content = content.replace(/<b[^>]*>/gi, '<b style="font-weight: 700;">');
      content = content.replace(/<h1/gi, '<h1 style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 700; font-size: 36rpx; color: #1C56BB; line-height: 48rpx; margin: 20rpx 0 10rpx;"');
      content = content.replace(/<h2/gi, '<h2 style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 600; font-size: 32rpx; color: #1C56BB; line-height: 44rpx; margin: 18rpx 0 10rpx;"');
      content = content.replace(/<h3/gi, '<h3 style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 500; font-size: 30rpx; color: #1C56BB; line-height: 40rpx; margin: 16rpx 0 10rpx;"');
      content = content.replace(/<ul/gi, '<ul style="margin: 10rpx 0 10rpx 40rpx; padding: 0; list-style-type: disc;"');
      content = content.replace(/<ol/gi, '<ol style="margin: 10rpx 0 10rpx 40rpx; padding: 0; list-style-type: decimal;"');
      content = content.replace(/<li/gi, '<li style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-size: 26rpx; color: #1A1A1A; line-height: 38rpx; margin: 5rpx 0;"');
      content = content.replace(/<a /gi, '<a style="color: #1C56BB; text-decoration: underline;"');
      return content;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "e4"),
    d: $data.personData.title
  }, $data.personData.title ? common_vendor.e({
    e: common_vendor.t($data.personData.title),
    f: $data.personData.remark
  }, $data.personData.remark ? {
    g: common_vendor.t($data.personData.remark)
  } : {}) : {}, {
    h: $data.loading
  }, $data.loading ? {} : !$data.personData.content ? {} : common_vendor.e({
    j: $data.personData.imageUrl
  }, $data.personData.imageUrl ? {
    k: $data.personData.imageUrl
  } : {}, {
    l: $options.fullContent
  }), {
    i: !$data.personData.content,
    m: $data.bottomSafeHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-c8ec672d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/people/detail.js.map
