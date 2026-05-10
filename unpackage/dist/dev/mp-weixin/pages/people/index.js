"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      personList: [],
      // 分页相关
      currentPage: 1,
      pageSize: 15,
      // 每次加载15条
      hasMore: true,
      isLoadingMore: false,
      // 分类参数
      categoryType: null,
      categoryId: null,
      // loading防抖
      loadingTimer: null,
      showLoading: false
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
    this.loadPeopleData();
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
    // loading防抖：延迟500ms显示，避免一闪而过
    setLoadingWithDebounce(loading) {
      if (loading) {
        this.loadingTimer = setTimeout(() => {
          this.showLoading = true;
        }, 500);
      } else {
        if (this.loadingTimer) {
          clearTimeout(this.loadingTimer);
          this.loadingTimer = null;
        }
        this.showLoading = false;
      }
    },
    // 解析 param 字符串，提取 categoryType 和 categoryId
    parseParam(paramStr) {
      if (!paramStr)
        return null;
      const result = {};
      const pairs = paramStr.split("&");
      pairs.forEach((pair) => {
        const [key, value] = pair.split("=");
        if (key && value) {
          result[key] = value;
        }
      });
      return result;
    },
    // 获取分类参数（从首页接口）
    async getCategoryParams() {
      try {
        const rlt = await this.$http.get("/app-api/cms/home/get_json_url", {}, {
          header: { "tenant-id": 167 }
        });
        const jsonUrl = typeof rlt === "string" ? rlt : rlt.url;
        if (!jsonUrl) {
          common_vendor.index.__f__("error", "at pages/people/index.vue:168", "首页接口返回为空");
          return null;
        }
        const res = await this.$http.get(jsonUrl, {}, {
          header: { "tenant-id": 167 }
        });
        if (res.personList && res.personList.length > 0) {
          const param = res.personList[0].param || "";
          common_vendor.index.__f__("log", "at pages/people/index.vue:179", "从首页获取到 personList[0].param:", param);
          return this.parseParam(param);
        }
        return null;
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/people/index.vue:185", "获取分类参数失败:", err);
        return null;
      }
    },
    async loadPeopleData(isLoadMore = false) {
      this.setLoadingWithDebounce(true);
      try {
        if (!this.categoryType || !this.categoryId) {
          const params = await this.getCategoryParams();
          if (params && params.categoryType && params.categoryId) {
            this.categoryType = parseInt(params.categoryType);
            this.categoryId = parseInt(params.categoryId);
            common_vendor.index.__f__("log", "at pages/people/index.vue:201", "解析分类参数:", "categoryType=", this.categoryType, "categoryId=", this.categoryId);
          } else {
            common_vendor.index.__f__("error", "at pages/people/index.vue:203", "无法获取分类参数");
            common_vendor.index.showToast({ title: "获取分类信息失败", icon: "none" });
            return;
          }
        }
        common_vendor.index.__f__("log", "at pages/people/index.vue:209", "开始加载南院人物数据... pageNo:", this.currentPage);
        const res = await this.$http.post("/app-api/cms/ducoment/page", {
          pageNo: this.currentPage,
          pageSize: this.pageSize,
          categoryType: this.categoryType,
          categoryId: this.categoryId,
          title: "",
          remark: ""
        });
        common_vendor.index.__f__("log", "at pages/people/index.vue:220", "南院人物接口返回:", res);
        let list = [];
        let total = 0;
        if (res && res.pageResult && res.pageResult.list) {
          list = res.pageResult.list;
          total = res.pageResult.total || 0;
        } else if (res && res.data && res.data.pageResult) {
          list = res.data.pageResult.list || [];
          total = res.data.pageResult.total || 0;
        }
        common_vendor.index.__f__("log", "at pages/people/index.vue:233", "南院人物列表:", list, "总数:", total);
        const formattedList = list.map((item) => ({
          id: item.id,
          title: item.title || item.name || "",
          imageUrl: item.filePath || item.imageUrl || item.image || item.imagePath,
          remark: item.remark || item.summary || item.desc || "点击查看详情",
          content: item.content || "",
          param: item.param || "",
          createTime: item.createTime,
          ...item
        }));
        if (isLoadMore) {
          this.personList = [...this.personList, ...formattedList];
        } else {
          this.personList = formattedList;
        }
        this.hasMore = this.personList.length < total;
        common_vendor.index.__f__("log", "at pages/people/index.vue:257", "人物列表当前显示:", this.personList.length, "总数:", total, "hasMore:", this.hasMore);
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/people/index.vue:260", "加载人物数据失败:", err);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.setLoadingWithDebounce(false);
      }
    },
    // 加载更多数据
    loadMore() {
      if (this.showLoading || !this.hasMore) {
        common_vendor.index.__f__("log", "at pages/people/index.vue:271", "跳过加载：showLoading=", this.showLoading, "hasMore=", this.hasMore);
        return;
      }
      this.currentPage++;
      this.loadPeopleData(true);
    },
    goToPersonDetail(person) {
      common_vendor.index.navigateTo({
        url: `/pages/people/detail?title=${encodeURIComponent(person.title)}&imageUrl=${encodeURIComponent(person.imageUrl)}&remark=${encodeURIComponent(person.remark || "")}&param=${encodeURIComponent(person.param || "")}`
      });
    }
  },
  // 页面卸载时清理定时器
  onUnload() {
    if (this.loadingTimer) {
      clearTimeout(this.loadingTimer);
      this.loadingTimer = null;
    }
  },
  // 触底加载更多（页面级）
  onReachBottom() {
    common_vendor.index.__f__("log", "at pages/people/index.vue:296", "页面触底，触发加载更多");
    this.loadMore();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "48"),
    d: $data.personList.length > 0
  }, $data.personList.length > 0 ? {
    e: common_vendor.f($data.personList, (person, index, i0) => {
      return {
        a: common_vendor.t(person.title),
        b: common_vendor.t(person.remark || "点击查看详情"),
        c: person.imageUrl,
        d: index,
        e: common_vendor.o(($event) => $options.goToPersonDetail(person), index)
      };
    }),
    f: common_assets._imports_1$6
  } : {}, {
    g: $data.personList.length === 0
  }, $data.personList.length === 0 ? {} : {}, {
    h: $data.personList.length > 0
  }, $data.personList.length > 0 ? common_vendor.e({
    i: $data.showLoading
  }, $data.showLoading ? {} : !$data.hasMore ? {} : {}, {
    j: !$data.hasMore
  }) : {}, {
    k: $data.bottomSafeHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-5f7856ee"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/people/index.js.map
