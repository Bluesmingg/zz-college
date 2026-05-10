"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      loading: false,
      title: "",
      date: "",
      param: "",
      content: "",
      imageUrls: []
      // 存储所有图片URL用于预览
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
    this.title = decodeURIComponent(options.title || "");
    this.date = decodeURIComponent(options.date || "");
    this.param = decodeURIComponent(options.param || "");
    common_vendor.index.__f__("log", "at pages/brochure/content.vue:93", "详情页参数:", { title: this.title, date: this.date, param: this.param });
    if (this.param) {
      this.loadContent();
    }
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
    // 点击内容区域 - 预览图片
    onContentClick() {
      if (this.imageUrls.length > 0) {
        common_vendor.index.previewImage({
          urls: this.imageUrls,
          current: this.imageUrls[0],
          showmenu: true
          // 允许长按保存图片
        });
      }
    },
    // 格式化日期
    formatDate(dateStr) {
      if (!dateStr)
        return "";
      if (!isNaN(dateStr) && dateStr.length === 13) {
        const date = new Date(parseInt(dateStr));
        return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
      }
      return dateStr;
    },
    async loadContent() {
      this.loading = true;
      try {
        const requestData = { param: this.param };
        common_vendor.index.__f__("log", "at pages/brochure/content.vue:139", "招生简章详情请求参数:", requestData);
        const res = await this.$http.post("/app-api/cms/ducoment/get_json_url", requestData);
        common_vendor.index.__f__("log", "at pages/brochure/content.vue:142", "招生简章详情原始数据:", res);
        let data = res;
        if (typeof data === "string") {
          if (data.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/brochure/content.vue:151", "招生简章详情：检测到URL链接，需要二次请求:", data);
            try {
              const cdnRes = await this.$http.get(data);
              common_vendor.index.__f__("log", "at pages/brochure/content.vue:155", "招生简章详情：CDN返回的数据:", cdnRes);
              if (typeof cdnRes === "string") {
                try {
                  data = JSON.parse(cdnRes);
                } catch (e) {
                  data = { content: cdnRes };
                }
              } else {
                data = cdnRes;
              }
            } catch (cdnErr) {
              common_vendor.index.__f__("error", "at pages/brochure/content.vue:168", "招生简章详情：请求CDN链接失败:", cdnErr);
              this.content = '<p style="color: #999; text-align: center;">加载内容失败，请重试</p>';
              return;
            }
          } else {
            try {
              data = JSON.parse(data);
              common_vendor.index.__f__("log", "at pages/brochure/content.vue:176", "招生简章详情：解析JSON字符串成功:", data);
            } catch (e) {
              common_vendor.index.__f__("error", "at pages/brochure/content.vue:178", "招生简章详情：解析JSON失败:", e);
              this.content = this.formatRichText(data);
              return;
            }
          }
        }
        if (typeof data === "object" && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/brochure/content.vue:191", "招生简章详情：从对象字段检测到URL链接:", possibleUrl);
            try {
              const cdnRes = await this.$http.get(possibleUrl);
              common_vendor.index.__f__("log", "at pages/brochure/content.vue:194", "招生简章详情：CDN返回的数据:", cdnRes);
              if (typeof cdnRes === "string") {
                try {
                  data = JSON.parse(cdnRes);
                } catch (e) {
                  data = { content: cdnRes };
                }
              } else {
                data = cdnRes;
              }
            } catch (cdnErr) {
              common_vendor.index.__f__("error", "at pages/brochure/content.vue:207", "招生简章详情：请求CDN链接失败:", cdnErr);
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
        common_vendor.index.__f__("log", "at pages/brochure/content.vue:222", "招生简章详情提取的content:", contentHtml ? contentHtml.substring(0, 200) + "..." : "空");
        if (contentHtml) {
          this.content = this.formatRichText(contentHtml);
        } else {
          this.content = '<p style="color: #999; text-align: center;">暂无内容</p>';
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/brochure/content.vue:231", "获取招生简章详情失败:", error);
        this.content = '<p style="color: #999; text-align: center;">加载失败，请重试</p>';
      } finally {
        this.loading = false;
      }
    },
    // 格式化富文本（处理样式）
    formatRichText(html) {
      if (!html)
        return "";
      let content = String(html);
      this.imageUrls = [];
      const imgRegex = /<img[^>]+src="([^"]+)"/gi;
      let match;
      while ((match = imgRegex.exec(content)) !== null) {
        if (match[1] && !this.imageUrls.includes(match[1])) {
          this.imageUrls.push(match[1]);
        }
      }
      content = content.replace(/<img([^>]*)>/gi, (match2, attrs) => {
        const srcMatch = attrs.match(/src="([^"]+)"/);
        const src = srcMatch ? srcMatch[1] : "";
        attrs = attrs.replace(/style="[^"]*"/gi, "");
        return `<div style="max-width: 100%; overflow: hidden;" data-img-src="${src}"><img${attrs} style="max-width: 100% !important; width: 100% !important; height: auto !important; display: block;"></div>`;
      });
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
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "d8"),
    d: common_assets._imports_1$1,
    e: $data.title
  }, $data.title ? common_vendor.e({
    f: common_vendor.t($data.title),
    g: $data.date
  }, $data.date ? {
    h: common_vendor.t($options.formatDate($data.date))
  } : {}) : {}, {
    i: $data.loading
  }, $data.loading ? {} : !$data.content ? {} : common_vendor.e({
    k: $data.content,
    l: $data.imageUrls.length > 0
  }, $data.imageUrls.length > 0 ? {} : {}, {
    m: common_vendor.o((...args) => $options.onContentClick && $options.onContentClick(...args), "58")
  }), {
    j: !$data.content,
    n: $data.bottomSafeHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-85de74d1"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/brochure/content.js.map
