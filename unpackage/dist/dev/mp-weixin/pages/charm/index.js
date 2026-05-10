"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      scrollViewHeight: 0,
      // scroll-view 高度
      tabList: [],
      currentTabIndex: 0,
      // 分页相关
      allImages: [],
      // 全部图片数据
      currentImages: [],
      // 当前显示的图片
      currentPage: 1,
      pageSize: 10,
      hasMore: true,
      isLoading: false,
      isLoadingMore: false
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    const headerHeight = 44;
    this.scrollViewHeight = systemInfo.windowHeight - (systemInfo.statusBarHeight || 20) - headerHeight;
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom;
    }
    this.loadCategoryData();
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
    // 加载分类列表
    async loadCategoryData() {
      this.isLoading = true;
      try {
        common_vendor.index.__f__("log", "at pages/charm/index.vue:147", "开始加载魅力南院分类数据...");
        const res = await this.$http.post("/app-api/cms/categoryList/getJsonUrl", {
          param: "categoryType=8"
        });
        common_vendor.index.__f__("log", "at pages/charm/index.vue:153", "分类接口返回:", res);
        let data = res;
        if (typeof data === "string" && data.trim().startsWith("http")) {
          common_vendor.index.__f__("log", "at pages/charm/index.vue:160", "检测到URL，二次请求:", data);
          const cdnRes = await this.$http.get(data);
          data = cdnRes;
        }
        if (typeof data === "object" && data !== null) {
          const possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/charm/index.vue:169", "从字段检测到URL:", possibleUrl);
            const cdnRes = await this.$http.get(possibleUrl);
            data = cdnRes;
          }
        }
        let list = [];
        if (Array.isArray(data)) {
          list = data;
        } else if (typeof data === "object" && data !== null) {
          list = data.children || data.data || data.result || data.list || [];
        }
        common_vendor.index.__f__("log", "at pages/charm/index.vue:183", "分类列表:", list);
        this.tabList = list.filter((item) => {
          const name = item.name || item.title || item.categoryName || "";
          return name !== "最新";
        }).map((item) => ({
          id: item.id || item.categoryId,
          name: item.name || item.title || item.categoryName,
          param: item.param || "",
          ...item
        }));
        if (this.tabList.length > 0) {
          await this.loadTabImages(0);
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/charm/index.vue:204", "加载分类数据失败:", err);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.isLoading = false;
      }
    },
    // 切换 tab
    async switchTab(index) {
      if (this.currentTabIndex === index)
        return;
      this.currentTabIndex = index;
      this.currentPage = 1;
      this.hasMore = true;
      this.allImages = [];
      await this.loadTabImages(index);
    },
    // 加载指定 tab 的图片
    async loadTabImages(index) {
      this.isLoading = true;
      this.currentImages = [];
      try {
        const tab = this.tabList[index];
        if (!tab || !tab.param) {
          common_vendor.index.__f__("warn", "at pages/charm/index.vue:230", "当前 tab 没有 param 参数");
          return;
        }
        common_vendor.index.__f__("log", "at pages/charm/index.vue:234", `加载 tab[${index}] 图片, param:`, tab.param);
        const res = await this.$http.post("/app-api/cms/categoryDetail/getJsonUrl", {
          param: tab.param
        });
        common_vendor.index.__f__("log", "at pages/charm/index.vue:240", "图片接口返回:", res);
        let data = res;
        if (typeof data === "string" && data.trim().startsWith("http")) {
          common_vendor.index.__f__("log", "at pages/charm/index.vue:247", "检测到URL，二次请求:", data);
          const cdnRes = await this.$http.get(data);
          data = cdnRes;
        }
        if (typeof data === "object" && data !== null) {
          const possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/charm/index.vue:256", "从字段检测到URL:", possibleUrl);
            const cdnRes = await this.$http.get(possibleUrl);
            data = cdnRes;
          }
        }
        let list = [];
        if (Array.isArray(data)) {
          list = data;
        } else if (typeof data === "object" && data !== null) {
          list = data.children || data.data || data.result || data.list || [];
        }
        common_vendor.index.__f__("log", "at pages/charm/index.vue:270", "图片列表:", list);
        this.allImages = list.map((item) => ({
          id: item.id,
          title: item.title || item.name,
          imageUrl: item.imageUrl || item.image || item.url || item.src || "",
          ...item
        }));
        this.currentImages = this.allImages.slice(0, this.pageSize);
        this.hasMore = this.allImages.length > this.pageSize;
        this.currentPage = 1;
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/charm/index.vue:286", "加载图片数据失败:", err);
        common_vendor.index.showToast({ title: "加载图片失败", icon: "none" });
      } finally {
        this.isLoading = false;
      }
    },
    // 加载更多数据
    loadMore() {
      common_vendor.index.__f__("log", "at pages/charm/index.vue:295", "触发触底加载，当前页:", this.currentPage, "hasMore:", this.hasMore);
      if (this.isLoadingMore || !this.hasMore) {
        common_vendor.index.__f__("log", "at pages/charm/index.vue:298", "跳过加载：isLoadingMore=", this.isLoadingMore, "hasMore=", this.hasMore);
        return;
      }
      this.isLoadingMore = true;
      setTimeout(() => {
        const startIndex = this.currentPage * this.pageSize;
        const endIndex = startIndex + this.pageSize;
        const moreData = this.allImages.slice(startIndex, endIndex);
        common_vendor.index.__f__("log", "at pages/charm/index.vue:310", "加载更多数据：start=", startIndex, "end=", endIndex, "count=", moreData.length);
        if (moreData.length > 0) {
          this.currentImages = [...this.currentImages, ...moreData];
          this.currentPage++;
          this.hasMore = this.currentImages.length < this.allImages.length;
          common_vendor.index.__f__("log", "at pages/charm/index.vue:316", "加载更多完成，当前显示:", this.currentImages.length, "总共:", this.allImages.length);
        } else {
          this.hasMore = false;
          common_vendor.index.__f__("log", "at pages/charm/index.vue:319", "没有更多数据了");
        }
        this.isLoadingMore = false;
      }, 300);
    },
    // 预览图片
    previewImage(currentIndex) {
      const urls = this.currentImages.map((img) => img.imageUrl).filter((url) => url);
      if (urls.length === 0)
        return;
      common_vendor.index.previewImage({
        current: urls[currentIndex],
        urls
      });
    }
  },
  // 页面级触底加载（作为 scroll-view 的备选）
  onReachBottom() {
    common_vendor.index.__f__("log", "at pages/charm/index.vue:343", "页面触底，触发加载更多");
    this.loadMore();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "88"),
    d: $data.tabList.length > 0
  }, $data.tabList.length > 0 ? {
    e: common_vendor.f($data.tabList, (tab, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(tab.name || tab.title),
        b: $data.currentTabIndex === index
      }, $data.currentTabIndex === index ? {} : {}, {
        c: index,
        d: $data.currentTabIndex === index ? 1 : "",
        e: common_vendor.o(($event) => $options.switchTab(index), index)
      });
    })
  } : {}, {
    f: $data.currentImages.length > 0
  }, $data.currentImages.length > 0 ? {
    g: common_vendor.f($data.currentImages, (img, index, i0) => {
      return common_vendor.e({
        a: img.imageUrl || img.url || img.src,
        b: img.title
      }, img.title ? {
        c: common_vendor.t(img.title)
      } : {}, {
        d: index,
        e: common_vendor.o(($event) => $options.previewImage(index), index)
      });
    })
  } : {}, {
    h: $data.currentImages.length > 0
  }, $data.currentImages.length > 0 ? common_vendor.e({
    i: $data.isLoadingMore
  }, $data.isLoadingMore ? {} : !$data.hasMore ? {} : {}, {
    j: !$data.hasMore
  }) : {}, {
    k: $data.currentImages.length === 0 && !$data.isLoading
  }, $data.currentImages.length === 0 && !$data.isLoading ? {} : {}, {
    l: $data.isLoading
  }, $data.isLoading ? {} : {}, {
    m: $data.bottomSafeHeight + "px",
    n: $data.scrollViewHeight + "px",
    o: common_vendor.o((...args) => $options.loadMore && $options.loadMore(...args), "ba")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a17aa5eb"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/charm/index.js.map
