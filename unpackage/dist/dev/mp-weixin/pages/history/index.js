"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 20,
      showFilter: false,
      // 后端接口字段映射
      yearPlan: 2025,
      // 年份 -> yearPlan (数字)
      area: "广西壮族自治区",
      // 地区 -> area
      batch: "普通本科批",
      // 批次 -> batch
      subject: "物理+化学",
      // 科类 -> subject
      major: "",
      // 专业名 -> major
      yearOptions: [],
      // 从接口获取
      areaOptions: [],
      // 从接口获取
      batchOptions: [],
      // 从接口获取
      subjectOptions: [],
      // 从接口获取
      majorList: [],
      // Loading 计数器，避免多个请求重复弹窗
      loadingCount: 0
    };
  },
  computed: {
    filterText() {
      return `${this.yearPlan}-${this.area}-${this.batch}-${this.subject}`;
    }
  },
  async onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    await this.loadAreaList(false);
    await this.loadYearList(false);
    this.initDefaultValues();
    await this.loadBatchList(false);
    await this.loadSubjectList(false);
    await this.fetchHistoryData(false);
  },
  methods: {
    openFilter() {
      this.showFilter = true;
    },
    closeFilter() {
      this.showFilter = false;
    },
    selectYear(year) {
      this.yearPlan = year;
      this.reloadCascadingFilters();
    },
    selectArea(area) {
      this.area = area;
      this.reloadCascadingFilters();
    },
    selectBatch(batch) {
      this.batch = batch;
      this.loadSubjectList(false);
    },
    selectSubject(subject) {
      this.subject = subject;
    },
    // 重新加载级联筛选项
    async reloadCascadingFilters() {
      await this.loadAreaList(false);
      if (this.areaOptions.length > 0 && !this.areaOptions.includes(this.area)) {
        this.area = this.areaOptions.find((item) => item === "广西壮族自治区") || this.areaOptions[0];
      }
      this.batch = "";
      this.subject = "";
      await this.loadBatchList(false);
      await this.loadSubjectList(false);
    },
    // 初始化默认值
    initDefaultValues() {
      if (this.yearOptions.length > 0) {
        const defaultYear = this.yearOptions.find((item) => String(item) === "2025") || this.yearOptions[0];
        this.yearPlan = defaultYear;
      }
      if (this.areaOptions.length > 0) {
        const defaultArea = this.areaOptions.find((item) => item === "广西壮族自治区") || this.areaOptions[0];
        this.area = defaultArea;
      }
      if (this.batchOptions.length > 0) {
        const defaultBatch = this.batchOptions.find((item) => item === "普通本科批") || this.batchOptions[0];
        this.batch = defaultBatch;
      }
      if (this.subjectOptions.length > 0) {
        const defaultSubject = this.subjectOptions.find((item) => item === "物理+化学") || this.subjectOptions[0];
        this.subject = defaultSubject;
      }
    },
    // 加载地区列表
    async loadAreaList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag)
          this.showLoading();
        const res = await this.$http.get("/app-api/cms/hisscore/areaList", { year: this.yearPlan }, { showLoading: false });
        this.areaOptions = res || [];
        common_vendor.index.__f__("log", "at pages/history/index.vue:266", "地区列表:", this.areaOptions);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/history/index.vue:268", "加载地区列表失败:", error);
        this.areaOptions = [];
      } finally {
        if (showLoadingFlag)
          this.hideLoading();
      }
    },
    // 加载年份列表
    async loadYearList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag)
          this.showLoading();
        const res = await this.$http.get("/app-api/cms/hisscore/yearList", {}, { showLoading: false });
        this.yearOptions = res || [];
        common_vendor.index.__f__("log", "at pages/history/index.vue:280", "年份列表:", this.yearOptions);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/history/index.vue:282", "加载年份列表失败:", error);
        this.yearOptions = [];
      } finally {
        if (showLoadingFlag)
          this.hideLoading();
      }
    },
    // 加载批次列表
    async loadBatchList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag)
          this.showLoading();
        const params = {
          year: this.yearPlan,
          area: this.area
        };
        const res = await this.$http.get("/app-api/cms/hisscore/batchList", params, { showLoading: false });
        common_vendor.index.__f__("log", "at pages/history/index.vue:297", "批次接口原始返回:", JSON.stringify(res));
        this.batchOptions = res || [];
        if (this.batchOptions.length > 0) {
          const defaultBatch = this.batchOptions.find((item) => item === "普通本科批") || this.batchOptions[0];
          this.batch = defaultBatch;
        }
        common_vendor.index.__f__("log", "at pages/history/index.vue:304", "批次列表处理结果:", this.batchOptions, "选中:", this.batch);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/history/index.vue:306", "加载批次列表失败:", error);
        this.batchOptions = [];
      } finally {
        if (showLoadingFlag)
          this.hideLoading();
      }
    },
    // 加载科类列表
    async loadSubjectList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag)
          this.showLoading();
        const params = {
          year: this.yearPlan,
          area: this.area
        };
        const res = await this.$http.get("/app-api/cms/hisscore/subjectList", params, { showLoading: false });
        this.subjectOptions = res || [];
        if (this.subjectOptions.length > 0) {
          const defaultSubject = this.subjectOptions.find((item) => item === "物理+化学") || this.subjectOptions[0];
          this.subject = defaultSubject;
        }
        common_vendor.index.__f__("log", "at pages/history/index.vue:331", "科类列表:", this.subjectOptions, "选中:", this.subject);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/history/index.vue:333", "加载科类列表失败:", error);
        this.subjectOptions = [];
      } finally {
        if (showLoadingFlag)
          this.hideLoading();
      }
    },
    async confirmFilter() {
      this.closeFilter();
      await this.fetchHistoryData(false);
    },
    // 显示 loading（带计数器，避免重复弹窗）
    showLoading(title = "加载中...") {
      this.loadingCount++;
      if (this.loadingCount === 1) {
        common_vendor.index.showLoading({ title });
      }
    },
    // 隐藏 loading（计数器归零时才真正关闭）
    hideLoading() {
      this.loadingCount = Math.max(0, this.loadingCount - 1);
      if (this.loadingCount === 0) {
        common_vendor.index.hideLoading();
      }
    },
    async fetchHistoryData(showLoadingFlag = false) {
      try {
        if (showLoadingFlag)
          this.showLoading();
        const params = {
          area: this.area,
          yearPlan: this.yearPlan,
          batch: this.batch,
          subject: this.subject,
          major: this.major
        };
        common_vendor.index.__f__("log", "at pages/history/index.vue:369", "请求参数:", params);
        const res = await this.$http.post("/app-api/cms/hisscore/list", params, {
          header: { "tenant-id": 167 },
          showLoading: false
        });
        common_vendor.index.__f__("log", "at pages/history/index.vue:376", "历年分数数据:", res);
        let list = [];
        if (Array.isArray(res)) {
          list = res;
        } else if (res.code === 0 || res.code === 200) {
          list = res.data || [];
        } else if (typeof res === "object" && res !== null) {
          list = res.data || res.result || res.list || res.items || [];
        }
        this.majorList = list.map((item) => ({
          name: item.major || item.name || "-",
          topScore: item.topScore || "-",
          lowScore: item.lowScore || "-",
          lowRank: item.controlScoreLow || item.lowRank || "-"
        }));
        common_vendor.index.__f__("log", "at pages/history/index.vue:399", "历年分数处理后的列表:", this.majorList);
        if (this.majorList.length === 0) {
          common_vendor.index.__f__("log", "at pages/history/index.vue:403", "返回数据为空");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/history/index.vue:406", "获取历年分数失败:", error);
        common_vendor.index.showToast({ title: "获取数据失败", icon: "none" });
      } finally {
        if (showLoadingFlag)
          this.hideLoading();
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
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "88"),
    d: common_assets._imports_1$1,
    e: common_assets._imports_2$1,
    f: common_vendor.t($options.filterText),
    g: common_vendor.o((...args) => $options.openFilter && $options.openFilter(...args), "6f"),
    h: common_assets._imports_3,
    i: $data.major,
    j: common_vendor.o(($event) => $data.major = $event.detail.value, "01"),
    k: $data.majorList.length === 0
  }, $data.majorList.length === 0 ? {} : {
    l: common_vendor.f($data.majorList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.t(item.topScore),
        c: common_vendor.t(item.lowScore),
        d: common_vendor.t(item.lowRank),
        e: index
      };
    })
  }, {
    m: $data.showFilter
  }, $data.showFilter ? {
    n: common_vendor.f($data.yearOptions, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.yearPlan === item ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.selectYear(item), index)
      };
    }),
    o: common_vendor.f($data.areaOptions, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.area === item ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.selectArea(item), index)
      };
    }),
    p: common_vendor.f($data.batchOptions, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.batch === item ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.selectBatch(item), index)
      };
    }),
    q: common_vendor.f($data.subjectOptions, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.subject === item ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.selectSubject(item), index)
      };
    }),
    r: common_vendor.o((...args) => $options.closeFilter && $options.closeFilter(...args), "11"),
    s: common_vendor.o((...args) => $options.confirmFilter && $options.confirmFilter(...args), "a1"),
    t: common_vendor.o(() => {
    }, "7f"),
    v: common_vendor.o((...args) => $options.closeFilter && $options.closeFilter(...args), "d1")
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b37acf1c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/history/index.js.map
