"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      // 底部安全区域高度
      collegeList: []
      // 院系列表数据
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
    this.loadCollegeList();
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
    toggleExpand(index) {
      this.collegeList[index].isExpanded = !this.collegeList[index].isExpanded;
    },
    async loadCollegeList() {
      try {
        common_vendor.index.__f__("log", "at pages/major/index.vue:115", "开始加载院系列表...");
        const rlt = await this.$http.get("/app-api/cms/home/get_json_url", {});
        common_vendor.index.__f__("log", "at pages/major/index.vue:119", "获取到 URL:", rlt);
        const jsonUrl = typeof rlt === "string" ? rlt : rlt.url;
        if (!jsonUrl) {
          common_vendor.index.__f__("error", "at pages/major/index.vue:124", "URL 为空");
          return;
        }
        const res = await this.$http.get(jsonUrl, {});
        common_vendor.index.__f__("log", "at pages/major/index.vue:129", "首页数据:", res);
        if (res.collegeList && res.collegeList.length > 0) {
          this.collegeList = res.collegeList.map((college, index) => ({
            ...college,
            isExpanded: index === 0
            // 第一个默认展开
          }));
          common_vendor.index.__f__("log", "at pages/major/index.vue:138", "院系列表加载完成:", this.collegeList.length);
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/major/index.vue:142", "加载院系列表失败:", error);
        common_vendor.index.showToast({
          title: "加载失败",
          icon: "none"
        });
      }
    },
    goToCollegeDetail(college, index) {
      common_vendor.index.__f__("log", "at pages/major/index.vue:151", "点击详情:", college, index);
      common_vendor.index.setStorageSync("currentCollege", college);
      common_vendor.index.navigateTo({
        url: `/pages/college/detail?id=${index}`,
        success: () => {
          common_vendor.index.__f__("log", "at pages/major/index.vue:157", "跳转成功");
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/major/index.vue:160", "跳转失败:", err);
          common_vendor.index.showToast({
            title: "页面跳转失败",
            icon: "none"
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
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "48"),
    d: common_assets._imports_1$3,
    e: $data.collegeList.length === 0
  }, $data.collegeList.length === 0 ? {} : {}, {
    f: common_vendor.f($data.collegeList, (college, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(college.title),
        b: common_vendor.o(($event) => $options.goToCollegeDetail(college, index), index),
        c: common_vendor.o(($event) => $options.toggleExpand(index), index),
        d: common_vendor.f(college.children, (major, majorIdx, i1) => {
          return {
            a: common_vendor.t(major.title),
            b: majorIdx,
            c: major.isActive ? 1 : ""
          };
        }),
        e: !college.children || college.children.length === 0
      }, !college.children || college.children.length === 0 ? {} : {}, {
        f: college.isExpanded,
        g: index
      });
    }),
    g: common_assets._imports_1$6,
    h: common_assets._imports_2$5,
    i: $data.bottomSafeHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4878b754"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/major/index.js.map
