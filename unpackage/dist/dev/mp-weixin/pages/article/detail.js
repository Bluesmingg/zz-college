"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      loading: false,
      articleTitle: "",
      articleDate: "",
      articleContent: "",
      imageUrls: [],
      // 存储所有图片URL用于预览
      // 文件展示相关
      fileMode: false,
      filePath: "",
      fileType: ""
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
    this.articleTitle = decodeURIComponent(options.title || "");
    this.articleDate = decodeURIComponent(options.date || "");
    const param = decodeURIComponent(options.param || "");
    common_vendor.index.__f__("log", "at pages/article/detail.vue:112", "文章详情页参数:", { title: this.articleTitle, date: this.articleDate, param });
    if (param) {
      this.loadArticleDetail(param);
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
    // 预览文件模式的图片
    previewFileImage() {
      if (this.filePath) {
        common_vendor.index.previewImage({
          urls: [this.filePath],
          current: this.filePath,
          showmenu: true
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
    async loadArticleDetail(param) {
      this.loading = true;
      try {
        const requestData = { param };
        common_vendor.index.__f__("log", "at pages/article/detail.vue:168", "文章详情请求参数:", requestData);
        const res = await this.$http.post("/app-api/cms/ducoment/get_json_url", requestData);
        common_vendor.index.__f__("log", "at pages/article/detail.vue:171", "文章详情原始数据:", res);
        let data = res;
        if (typeof data === "string") {
          if (data.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/article/detail.vue:180", "文章详情：检测到URL链接，需要二次请求:", data);
            try {
              const cdnRes = await this.$http.get(data);
              common_vendor.index.__f__("log", "at pages/article/detail.vue:183", "文章详情：CDN返回的数据:", cdnRes);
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
              common_vendor.index.__f__("error", "at pages/article/detail.vue:196", "文章详情：请求CDN链接失败:", cdnErr);
              this.articleContent = '<p style="color: #999; text-align: center;">加载内容失败，请重试</p>';
              return;
            }
          } else {
            try {
              data = JSON.parse(data);
              common_vendor.index.__f__("log", "at pages/article/detail.vue:204", "文章详情：解析JSON字符串成功:", data);
            } catch (e) {
              common_vendor.index.__f__("error", "at pages/article/detail.vue:206", "文章详情：解析JSON失败:", e);
              this.articleContent = this.$formatRichTextImage(data);
              return;
            }
          }
        }
        if (typeof data === "object" && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/article/detail.vue:218", "文章详情：从对象字段检测到URL链接:", possibleUrl);
            try {
              const cdnRes = await this.$http.get(possibleUrl);
              common_vendor.index.__f__("log", "at pages/article/detail.vue:221", "文章详情：CDN返回的数据:", cdnRes);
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
              common_vendor.index.__f__("error", "at pages/article/detail.vue:234", "文章详情：请求CDN链接失败:", cdnErr);
              this.articleContent = '<p style="color: #999; text-align: center;">加载内容失败，请重试</p>';
              return;
            }
          }
        }
        if (typeof data === "object" && data !== null && data.openMode === 3) {
          common_vendor.index.__f__("log", "at pages/article/detail.vue:243", "文件模式，filePath:", data.filePath);
          this.fileMode = true;
          this.filePath = data.filePath || "";
          if (this.filePath) {
            const lowerPath = this.filePath.toLowerCase();
            if (/\.(jpg|jpeg|png|gif|bmp|webp)$/.test(lowerPath)) {
              this.fileType = "image";
            } else if (/\.(mp4|mov|m4v|3gp|avi|flv)$/.test(lowerPath)) {
              this.fileType = "video";
            } else {
              this.fileType = "other";
            }
          }
          return;
        }
        let contentHtml = "";
        if (typeof data === "object" && data !== null) {
          contentHtml = data.content || data.data || data.result || data.text || "";
        } else if (typeof data === "string") {
          contentHtml = data;
        }
        common_vendor.index.__f__("log", "at pages/article/detail.vue:269", "文章详情提取的content:", contentHtml ? contentHtml.substring(0, 200) + "..." : "空");
        if (contentHtml) {
          this.articleContent = this.$formatRichTextImage(contentHtml);
        } else {
          this.articleContent = '<p style="color: #999; text-align: center;">暂无内容</p>';
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/article/detail.vue:278", "获取文章详情失败:", error);
        this.articleContent = '<p style="color: #999; text-align: center;">加载失败，请重试</p>';
      } finally {
        this.loading = false;
      }
    },
    // 打开文件
    openFile() {
      if (!this.filePath) {
        common_vendor.index.showToast({ title: "文件路径为空", icon: "none" });
        return;
      }
      common_vendor.index.showLoading({ title: "下载中..." });
      common_vendor.index.downloadFile({
        url: this.filePath,
        success: (res) => {
          common_vendor.index.hideLoading();
          if (res.statusCode === 200) {
            common_vendor.index.openDocument({
              filePath: res.tempFilePath,
              showMenu: true,
              success: () => {
                common_vendor.index.__f__("log", "at pages/article/detail.vue:305", "打开文件成功");
              },
              fail: (err) => {
                common_vendor.index.__f__("error", "at pages/article/detail.vue:308", "打开文件失败:", err);
                common_vendor.index.showToast({ title: "打开文件失败", icon: "none" });
              }
            });
          } else {
            common_vendor.index.showToast({ title: "下载失败", icon: "none" });
          }
        },
        fail: (err) => {
          common_vendor.index.hideLoading();
          common_vendor.index.__f__("error", "at pages/article/detail.vue:318", "下载文件失败:", err);
          common_vendor.index.showToast({ title: "下载失败", icon: "none" });
        }
      });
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
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "71"),
    d: common_assets._imports_1$1,
    e: $data.articleTitle
  }, $data.articleTitle ? common_vendor.e({
    f: common_vendor.t($data.articleTitle),
    g: $data.articleDate
  }, $data.articleDate ? {
    h: common_vendor.t($options.formatDate($data.articleDate))
  } : {}) : {}, {
    i: $data.loading
  }, $data.loading ? {} : $data.fileMode ? common_vendor.e({
    k: $data.fileType === "image"
  }, $data.fileType === "image" ? {
    l: $data.filePath,
    m: common_vendor.o((...args) => $options.previewFileImage && $options.previewFileImage(...args), "18")
  } : $data.fileType === "video" ? {
    o: $data.filePath
  } : {
    p: common_vendor.o((...args) => $options.openFile && $options.openFile(...args), "c6")
  }, {
    n: $data.fileType === "video"
  }) : !$data.articleContent ? {} : common_vendor.e({
    r: $data.articleContent,
    s: $data.imageUrls.length > 0
  }, $data.imageUrls.length > 0 ? {} : {}, {
    t: common_vendor.o((...args) => $options.onContentClick && $options.onContentClick(...args), "e2")
  }), {
    j: $data.fileMode,
    q: !$data.articleContent,
    v: $data.bottomSafeHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a5ebea5b"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/article/detail.js.map
