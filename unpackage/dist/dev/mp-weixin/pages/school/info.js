"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      loading: false,
      contentList: [],
      // 默认标题图片
      defaultImages: [
        "/static/image/profile/组 392.png"
      ]
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    this.loadSchoolInfo();
  },
  methods: {
    async loadSchoolInfo() {
      this.loading = true;
      try {
        common_vendor.index.__f__("log", "at pages/school/info.vue:86", "开始请求学校概况数据...");
        const res = await this.$http.get("/app-api/cms/introduction/getJsonUrl", {}, {
          header: {
            "tenant-id": 167,
            "Authorization": common_vendor.index.getStorageSync("USER_TOKEN") || ""
          }
        });
        common_vendor.index.__f__("log", "at pages/school/info.vue:95", "学校概况原始数据:", res);
        let data = res;
        if (typeof data === "string") {
          if (data.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/school/info.vue:104", "学校概况：检测到URL链接，需要二次请求:", data);
            try {
              const cdnRes = await this.$http.get(data);
              common_vendor.index.__f__("log", "at pages/school/info.vue:108", "学校概况：CDN返回的数据:", cdnRes);
              data = cdnRes;
            } catch (cdnErr) {
              common_vendor.index.__f__("error", "at pages/school/info.vue:111", "学校概况：请求CDN链接失败:", cdnErr);
              common_vendor.index.showToast({ title: "加载失败", icon: "none" });
              return;
            }
          } else {
            try {
              data = JSON.parse(data);
              common_vendor.index.__f__("log", "at pages/school/info.vue:119", "学校概况：解析JSON字符串成功:", data);
            } catch (e) {
              common_vendor.index.__f__("error", "at pages/school/info.vue:121", "学校概况：解析JSON失败:", e);
              common_vendor.index.showToast({ title: "数据格式错误", icon: "none" });
              return;
            }
          }
        }
        if (typeof data === "object" && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/school/info.vue:133", "学校概况：从对象字段检测到URL链接:", possibleUrl);
            try {
              const cdnRes = await this.$http.get(possibleUrl);
              common_vendor.index.__f__("log", "at pages/school/info.vue:136", "学校概况：CDN返回的数据:", cdnRes);
              data = cdnRes;
            } catch (cdnErr) {
              common_vendor.index.__f__("error", "at pages/school/info.vue:139", "学校概况：请求CDN链接失败:", cdnErr);
              common_vendor.index.showToast({ title: "加载失败", icon: "none" });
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
        common_vendor.index.__f__("log", "at pages/school/info.vue:154", "学校概况：提取的 content:", contentHtml ? contentHtml.substring(0, 200) + "..." : "空");
        if (contentHtml) {
          contentHtml = this.formatRichText(contentHtml);
          this.contentList = [{
            image: this.defaultImages[0] || "",
            content: contentHtml
          }];
        } else {
          this.contentList = [];
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/school/info.vue:170", "获取学校概况失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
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
if (!Array) {
  const _easycom_custom_tabbar2 = common_vendor.resolveComponent("custom-tabbar");
  _easycom_custom_tabbar2();
}
const _easycom_custom_tabbar = () => "../../components/custom-tabbar/custom-tabbar.js";
if (!Math) {
  _easycom_custom_tabbar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "24"),
    d: common_assets._imports_1$1,
    e: common_assets._imports_2,
    f: $data.loading
  }, $data.loading ? {} : $data.contentList.length === 0 ? {} : {}, {
    g: $data.contentList.length === 0,
    h: common_vendor.f($data.contentList, (item, index, i0) => {
      return common_vendor.e({
        a: item.image
      }, item.image ? {
        b: item.image
      } : {}, {
        c: item.content,
        d: index
      });
    }),
    i: common_vendor.p({
      current: 1
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-61667359"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/school/info.js.map
