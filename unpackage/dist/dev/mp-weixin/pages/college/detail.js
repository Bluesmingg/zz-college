"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0,
      collegeTitle: "",
      collegeId: "",
      collegeParam: "",
      activeTab: "overview",
      loading: false,
      overviewContent: "",
      majorList: []
    };
  },
  onLoad(options) {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    this.bottomSafeHeight = systemInfo.safeArea ? systemInfo.screenHeight - systemInfo.safeArea.bottom : 0;
    const college = common_vendor.index.getStorageSync("currentCollege");
    common_vendor.index.__f__("log", "at pages/college/detail.vue:92", "从storage读取college:", college);
    if (college && college.title) {
      this.collegeTitle = college.title;
      this.majorList = college.children || [];
      this.collegeParam = college.param || "";
      common_vendor.index.__f__("log", "at pages/college/detail.vue:99", "使用storage数据:", this.collegeTitle, this.majorList.length, this.collegeParam);
    } else {
      this.collegeTitle = decodeURIComponent(options.title || "");
      try {
        this.majorList = JSON.parse(decodeURIComponent(options.children || "[]"));
      } catch (e) {
        this.majorList = [];
      }
      this.collegeParam = decodeURIComponent(options.param || "");
      common_vendor.index.__f__("log", "at pages/college/detail.vue:109", "使用URL参数:", this.collegeTitle, this.majorList.length, this.collegeParam);
    }
    this.collegeId = this.getCollegeId(this.collegeTitle);
    this.loadOverview();
    common_vendor.index.removeStorageSync("currentCollege");
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack({ fail: () => common_vendor.index.switchTab({ url: "/pages/index/index" }) });
    },
    async loadOverview() {
      this.loading = true;
      try {
        let param = "";
        if (this.collegeParam) {
          param = this.collegeParam;
          common_vendor.index.__f__("log", "at pages/college/detail.vue:133", "使用学院param:", param);
        } else {
          param = `categoryType=9&categoryId=${this.collegeId}`;
          common_vendor.index.__f__("log", "at pages/college/detail.vue:137", "使用默认参数:", param);
        }
        common_vendor.index.__f__("log", "at pages/college/detail.vue:140", "学院概况请求参数:", param);
        const res = await this.$http.post("/app-api/cms/categoryDetail/getJsonUrl", { param });
        common_vendor.index.__f__("log", "at pages/college/detail.vue:143", "学院概况返回:", res);
        let data = res;
        if (typeof data === "string" && data.trim().startsWith("http")) {
          common_vendor.index.__f__("log", "at pages/college/detail.vue:149", "检测到URL，二次请求:", data);
          const cdnRes = await this.$http.get(data);
          data = cdnRes;
        }
        if (typeof data === "object" && data !== null) {
          const possibleUrl = data.content || data.data || data.result || data.text || data.url || "";
          if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
            common_vendor.index.__f__("log", "at pages/college/detail.vue:158", "从字段检测到URL，二次请求:", possibleUrl);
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
        common_vendor.index.__f__("log", "at pages/college/detail.vue:172", "提取到的内容:", contentHtml ? contentHtml.substring(0, 200) : "空");
        this.overviewContent = this.formatRichText(contentHtml);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/college/detail.vue:176", "获取学院概况失败:", error);
        this.overviewContent = "";
      } finally {
        this.loading = false;
      }
    },
    // 学院名称到ID的映射
    getCollegeId(title) {
      const collegeMap = {
        "交通运输学院": 1,
        "土木与建筑工程学院": 2,
        "商学院": 3,
        "智能制造学院": 4,
        "信息工程学院": 5,
        "艺术学院": 6,
        "食品与质量工程学院": 7,
        "数字经济学院": 8
      };
      return collegeMap[title] || 1;
    },
    goToMajorDetail(major) {
      common_vendor.index.navigateTo({
        url: `/pages/college/major-detail?title=${encodeURIComponent(major.title)}&college=${encodeURIComponent(this.collegeTitle)}&param=${encodeURIComponent(major.param || "")}`
      });
    },
    formatRichText(html) {
      if (!html)
        return "";
      let content = String(html);
      content = content.replace(/<img/gi, '<img style="max-width: 100%; height: auto;"');
      const forceStyle = "font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 400; font-size: 13px; color: #1A1A1A; line-height: 21px; letter-spacing: 1px; text-indent: 2em; text-align: justify; margin: 10rpx 0;";
      content = content.replace(/<p[^>]*>/gi, `<p style="${forceStyle}">`);
      content = content.replace(/<div[^>]*>/gi, `<div style="${forceStyle}">`);
      content = content.replace(/<span[^>]*>/gi, '<span style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-size: 13px; color: #1A1A1A;">');
      content = content.replace(/<strong[^>]*>/gi, '<strong style="font-weight: 700; color: #1A1A1A;">');
      content = content.replace(/<b[^>]*>/gi, '<b style="font-weight: 700;">');
      return content;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "bb"),
    d: common_assets._imports_1$1,
    e: common_vendor.t($data.collegeTitle),
    f: $data.activeTab === "overview"
  }, $data.activeTab === "overview" ? {} : {}, {
    g: $data.activeTab === "overview" ? 1 : "",
    h: common_vendor.o(($event) => $data.activeTab = "overview", "03"),
    i: $data.activeTab === "majors"
  }, $data.activeTab === "majors" ? {} : {}, {
    j: $data.activeTab === "majors" ? 1 : "",
    k: common_vendor.o(($event) => $data.activeTab = "majors", "3e"),
    l: $data.activeTab === "overview"
  }, $data.activeTab === "overview" ? common_vendor.e({
    m: $data.loading
  }, $data.loading ? {} : !$data.overviewContent ? {} : {
    o: $data.overviewContent
  }, {
    n: !$data.overviewContent
  }) : common_vendor.e({
    p: $data.majorList.length === 0
  }, $data.majorList.length === 0 ? {} : {
    q: common_vendor.f($data.majorList, (major, index, i0) => {
      return {
        a: common_vendor.t(major.title),
        b: index,
        c: common_vendor.o(($event) => $options.goToMajorDetail(major), index)
      };
    }),
    r: common_assets._imports_2$5
  }), {
    s: $data.bottomSafeHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2c4b87c2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/college/detail.js.map
