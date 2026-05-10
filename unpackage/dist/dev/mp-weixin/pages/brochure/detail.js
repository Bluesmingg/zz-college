"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      loading: false,
      dataList: []
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    this.loadBrochureList();
  },
  methods: {
    async loadBrochureList() {
      this.loading = true;
      try {
        const requestData = { param: "categoryId=107" };
        common_vendor.index.__f__("log", "at pages/brochure/detail.vue:79", "招生简章请求参数:", requestData);
        const res = await this.$http.post("/app-api/cms/categoryDetail/getJsonUrl", requestData);
        common_vendor.index.__f__("log", "at pages/brochure/detail.vue:82", "招生简章接口原始返回:", res);
        let data = res;
        if (typeof data === "string") {
          if (data.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/brochure/detail.vue:91", "招生简章：检测到URL链接，需要二次请求:", data);
            try {
              const cdnRes = await this.$http.get(data);
              common_vendor.index.__f__("log", "at pages/brochure/detail.vue:95", "招生简章：CDN返回的数据:", cdnRes);
              data = cdnRes;
            } catch (cdnErr) {
              common_vendor.index.__f__("error", "at pages/brochure/detail.vue:98", "招生简章：请求CDN链接失败:", cdnErr);
              common_vendor.index.showToast({ title: "加载失败", icon: "none" });
              return;
            }
          } else {
            try {
              data = JSON.parse(data);
              common_vendor.index.__f__("log", "at pages/brochure/detail.vue:106", "招生简章：解析JSON字符串成功:", data);
            } catch (e) {
              common_vendor.index.__f__("error", "at pages/brochure/detail.vue:108", "招生简章：解析JSON失败:", e);
              common_vendor.index.showToast({ title: "数据格式错误", icon: "none" });
              return;
            }
          }
        }
        if (typeof data === "object" && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/brochure/detail.vue:120", "招生简章：从对象字段检测到URL链接:", possibleUrl);
            try {
              const cdnRes = await this.$http.get(possibleUrl);
              common_vendor.index.__f__("log", "at pages/brochure/detail.vue:123", "招生简章：CDN返回的数据:", cdnRes);
              data = cdnRes;
            } catch (cdnErr) {
              common_vendor.index.__f__("error", "at pages/brochure/detail.vue:126", "招生简章：请求CDN链接失败:", cdnErr);
              common_vendor.index.showToast({ title: "加载失败", icon: "none" });
              return;
            }
          }
        }
        let list = [];
        if (Array.isArray(data)) {
          list = data;
        } else if (typeof data === "object" && data !== null) {
          list = data.children || data.data || data.result || data.list || data.items || [];
        }
        this.dataList = list.map((item) => ({
          title: item.title || item.name || "",
          date: item.createTime || item.date || item.publishTime || "",
          param: item.param || "",
          ...item
        }));
        common_vendor.index.__f__("log", "at pages/brochure/detail.vue:150", "招生简章列表:", this.dataList);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/brochure/detail.vue:152", "获取招生简章失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    async handleClick(item) {
      common_vendor.index.__f__("log", "at pages/brochure/detail.vue:160", "点击招生简章:", item);
      if (item.param) {
        common_vendor.index.showLoading({ title: "加载中...", mask: true });
        try {
          const res = await this.$http.post("/app-api/cms/ducoment/get_json_url", { param: item.param });
          common_vendor.index.__f__("log", "at pages/brochure/detail.vue:168", "招生简章详情接口返回:", res);
          let data = res;
          if (typeof res === "string" && res.trim().startsWith("http")) {
            const cdnRes = await this.$http.get(res);
            data = cdnRes;
          } else if (typeof res === "object" && res !== null) {
            const possibleUrl = res.content || res.data || res.result || res.text || res.url || "";
            if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
              const cdnRes = await this.$http.get(possibleUrl);
              data = cdnRes;
            }
          }
          common_vendor.index.hideLoading();
          if (data && (data.openMode == 3 || data.openMode === "3") && data.filePath) {
            common_vendor.index.__f__("log", "at pages/brochure/detail.vue:187", "文件模式，直接打开PDF:", data.filePath);
            this.openFile(data.filePath, item.title);
          } else {
            common_vendor.index.navigateTo({
              url: `/pages/brochure/content?title=${encodeURIComponent(item.title)}&date=${encodeURIComponent(item.createTime || "")}&param=${encodeURIComponent(item.param)}`
            });
          }
        } catch (error) {
          common_vendor.index.hideLoading();
          common_vendor.index.__f__("error", "at pages/brochure/detail.vue:197", "获取详情失败:", error);
          common_vendor.index.navigateTo({
            url: `/pages/brochure/content?title=${encodeURIComponent(item.title)}&date=${encodeURIComponent(item.createTime || "")}&param=${encodeURIComponent(item.param)}`
          });
        }
      } else {
        common_vendor.index.showToast({
          title: "查看：" + item.title.substring(0, 10) + "...",
          icon: "none"
        });
      }
    },
    // 打开文件（PDF等直接下载后用系统应用打开）
    openFile(filePath, title) {
      if (!filePath) {
        common_vendor.index.showToast({ title: "文件路径为空", icon: "none" });
        common_vendor.index.__f__("error", "at pages/brochure/detail.vue:215", "filePath为空，无法打开文件");
        return;
      }
      common_vendor.index.__f__("log", "at pages/brochure/detail.vue:219", "打开文件:", filePath);
      let url = filePath;
      if (!url.startsWith("http")) {
        url = "https://" + url;
      }
      common_vendor.index.showLoading({ title: "正在打开...", mask: true });
      common_vendor.index.downloadFile({
        url,
        success: (res) => {
          if (res.statusCode === 200) {
            common_vendor.index.openDocument({
              filePath: res.tempFilePath,
              showMenu: true,
              success: () => {
                common_vendor.index.hideLoading();
                common_vendor.index.__f__("log", "at pages/brochure/detail.vue:240", "打开文件成功");
              },
              fail: (err) => {
                common_vendor.index.hideLoading();
                common_vendor.index.__f__("error", "at pages/brochure/detail.vue:244", "打开文件失败:", err);
                common_vendor.index.showToast({ title: "打开失败", icon: "none" });
              }
            });
          } else {
            common_vendor.index.hideLoading();
            common_vendor.index.showToast({ title: "下载失败", icon: "none" });
          }
        },
        fail: (err) => {
          common_vendor.index.hideLoading();
          common_vendor.index.__f__("error", "at pages/brochure/detail.vue:255", "下载文件失败:", err);
          common_vendor.index.showToast({ title: "下载失败", icon: "none" });
        }
      });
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
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "71"),
    d: common_assets._imports_1$1,
    e: $data.loading
  }, $data.loading ? {} : $data.dataList.length === 0 ? {} : {
    g: common_vendor.f($data.dataList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.t(item.date),
        c: index,
        d: common_vendor.o(($event) => $options.handleClick(item), index)
      };
    })
  }, {
    f: $data.dataList.length === 0
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3cc643d8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/brochure/detail.js.map
