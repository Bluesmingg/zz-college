"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      loading: false,
      majorName: "",
      majorParam: "",
      content: ""
    };
  },
  onLoad(options) {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom;
    } else {
      this.bottomSafeHeight = 0;
    }
    this.majorName = decodeURIComponent(options.title || "");
    this.majorParam = decodeURIComponent(options.param || "");
    common_vendor.index.__f__("log", "at pages/college/major-detail.vue:84", "专业详情页名称:", this.majorName, "参数:", this.majorParam);
    this.loadMajorData();
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack({
        fail: () => {
          common_vendor.index.switchTab({
            url: "/pages/index/index"
          });
        }
      });
    },
    async loadMajorData() {
      this.loading = true;
      try {
        let paramValue = "";
        if (this.majorParam) {
          paramValue = this.majorParam;
          common_vendor.index.__f__("log", "at pages/college/major-detail.vue:109", "使用传入的参数:", paramValue);
        } else {
          paramValue = `categoryType=1&categoryId=${this.getMajorId(this.majorName)}`;
          common_vendor.index.__f__("log", "at pages/college/major-detail.vue:112", "使用默认构建的参数:", paramValue);
        }
        const requestData = { param: paramValue };
        common_vendor.index.__f__("log", "at pages/college/major-detail.vue:116", "专业详情请求参数:", requestData);
        const res = await this.$http.post("/app-api/cms/ducoment/get_json_url", requestData);
        common_vendor.index.__f__("log", "at pages/college/major-detail.vue:119", "专业详情原始数据:", res);
        let data = res;
        if (typeof data === "string") {
          if (data.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/college/major-detail.vue:127", "专业详情：检测到URL链接，需要二次请求:", data);
            try {
              const cdnRes = await this.$http.get(data);
              common_vendor.index.__f__("log", "at pages/college/major-detail.vue:130", "专业详情：CDN返回的数据:", cdnRes);
              data = cdnRes;
            } catch (cdnErr) {
              common_vendor.index.__f__("error", "at pages/college/major-detail.vue:133", "专业详情：请求CDN链接失败:", cdnErr);
              this.content = '<p style="color: #999; text-align: center;">加载内容失败，请重试</p>';
              return;
            }
          } else {
            try {
              data = JSON.parse(data);
              common_vendor.index.__f__("log", "at pages/college/major-detail.vue:140", "专业详情：解析JSON字符串成功:", data);
            } catch (e) {
              common_vendor.index.__f__("error", "at pages/college/major-detail.vue:142", "专业详情：解析JSON失败:", e);
              this.content = this.formatRichText(data);
              return;
            }
          }
        }
        if (typeof data === "object" && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/college/major-detail.vue:154", "专业详情：从对象字段检测到URL链接:", possibleUrl);
            try {
              const cdnRes = await this.$http.get(possibleUrl);
              common_vendor.index.__f__("log", "at pages/college/major-detail.vue:157", "专业详情：CDN返回的数据:", cdnRes);
              data = cdnRes;
            } catch (cdnErr) {
              common_vendor.index.__f__("error", "at pages/college/major-detail.vue:160", "专业详情：请求CDN链接失败:", cdnErr);
              this.content = '<p style="color: #999; text-align: center;">加载内容失败，请重试</p>';
              return;
            }
          }
        }
        let contentHtml = "";
        if (typeof data === "object" && data !== null) {
          contentHtml = data.content || data.data || data.result || data.text || "";
        } else if (typeof data === "string") {
          contentHtml = data;
        }
        common_vendor.index.__f__("log", "at pages/college/major-detail.vue:175", "专业详情提取的content:", contentHtml ? contentHtml.substring(0, 200) + "..." : "空");
        if (contentHtml) {
          this.content = this.formatRichText(contentHtml);
        } else {
          this.content = '<p style="color: #999; text-align: center;">暂无内容</p>';
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/college/major-detail.vue:184", "获取专业详情失败:", error);
        this.content = '<p style="color: #999; text-align: center;">加载失败，请重试</p>';
      } finally {
        this.loading = false;
      }
    },
    // 根据专业名称获取ID（简化版）
    getMajorId(name) {
      const majorMap = {
        "计算机科学与技术": 1,
        "软件工程": 2,
        "土木工程": 3,
        "机械设计制造及其自动化": 4,
        "电气工程及其自动化": 5,
        "工商管理": 6,
        "会计学": 7,
        "食品科学与工程": 8
      };
      return majorMap[name] || 1;
    },
    // 格式化富文本（处理样式）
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
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "71"),
    d: common_vendor.t($data.majorName),
    e: common_assets._imports_1$1,
    f: $data.majorName
  }, $data.majorName ? {
    g: common_vendor.t($data.majorName)
  } : {}, {
    h: $data.loading
  }, $data.loading ? {} : !$data.content ? {} : {
    j: $data.content
  }, {
    i: !$data.content,
    k: $data.bottomSafeHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-95cf4f67"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/college/major-detail.js.map
