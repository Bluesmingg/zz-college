"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 20,
      showFilter: false,
      selectedYear: "2025",
      selectedArea: "广西壮族自治区",
      selectedBatch: "普通本科",
      selectedCategory: "物理+化学",
      searchKeyword: "",
      yearOptions: [],
      // 从接口获取
      areaOptions: [],
      // 从接口获取
      batchOptions: [],
      // 从接口获取
      categoryOptions: [],
      // 从接口获取
      // 列表数据
      majorList: [],
      loading: false,
      // 计划概况
      overviewData: {
        majorCount: 0,
        planCount: 0
      },
      // Loading 计数器，避免多个请求重复弹窗
      loadingCount: 0
    };
  },
  computed: {
    filterText() {
      return `${this.selectedYear}-${this.selectedArea}-${this.selectedCategory}`;
    }
  },
  async onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    this.loadingCount = 0;
    common_vendor.index.hideLoading();
    await this.loadAreaList(false);
    await this.loadYearList(false);
    this.initDefaultValues();
    await this.loadBatchList(false);
    await this.loadCategoryList(false);
    await this.loadPlanData(false);
  },
  methods: {
    openFilter() {
      this.loadingCount = 0;
      common_vendor.index.hideLoading();
      this.showFilter = true;
    },
    closeFilter() {
      this.showFilter = false;
      this.loadingCount = 0;
      common_vendor.index.hideLoading();
    },
    selectYear(year) {
      this.selectedYear = year;
      this.reloadCascadingFilters();
    },
    selectArea(area) {
      this.selectedArea = area;
      this.reloadCascadingFilters();
    },
    selectBatch(batch) {
      this.selectedBatch = batch;
      this.loadCategoryList(false);
    },
    selectCategory(category) {
      this.selectedCategory = category;
    },
    // 重新加载级联筛选项
    async reloadCascadingFilters() {
      await this.loadAreaList(false);
      if (this.areaOptions.length > 0 && !this.areaOptions.includes(this.selectedArea)) {
        this.selectedArea = this.areaOptions.find((item) => item === "广西壮族自治区") || this.areaOptions[0];
      }
      this.selectedBatch = "";
      this.selectedCategory = "";
      await this.loadBatchList(false);
      await this.loadCategoryList(false);
    },
    // 初始化默认值
    initDefaultValues() {
      if (this.yearOptions.length > 0) {
        const defaultYear = this.yearOptions.find((item) => String(item) === "2025") || this.yearOptions[0];
        this.selectedYear = defaultYear;
      }
      if (this.areaOptions.length > 0) {
        const defaultArea = this.areaOptions.find((item) => item === "广西壮族自治区") || this.areaOptions[0];
        this.selectedArea = defaultArea;
      }
      if (this.batchOptions.length > 0) {
        const defaultBatch = this.batchOptions.find((item) => item === "普通本科") || this.batchOptions[0];
        this.selectedBatch = defaultBatch;
      }
      if (this.categoryOptions.length > 0) {
        const defaultCategory = this.categoryOptions.find((item) => item === "物理+化学") || this.categoryOptions[0];
        this.selectedCategory = defaultCategory;
      }
    },
    // 加载地区列表
    async loadAreaList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag)
          this.showLoading();
        const res = await this.$http.get("/app-api/cms/admission-plan/areaList", { year: this.selectedYear }, { showLoading: false });
        this.areaOptions = res || [];
        common_vendor.index.__f__("log", "at pages/plan/index.vue:295", "地区列表:", this.areaOptions);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/plan/index.vue:297", "加载地区列表失败:", error);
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
        const res = await this.$http.get("/app-api/cms/admission-plan/yearList", {}, { showLoading: false });
        this.yearOptions = res || [];
        common_vendor.index.__f__("log", "at pages/plan/index.vue:309", "年份列表:", this.yearOptions);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/plan/index.vue:311", "加载年份列表失败:", error);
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
          year: this.selectedYear,
          area: this.selectedArea
        };
        const res = await this.$http.get("/app-api/cms/admission-plan/batchList", params, { showLoading: false });
        common_vendor.index.__f__("log", "at pages/plan/index.vue:326", "批次接口原始返回:", JSON.stringify(res));
        this.batchOptions = res || [];
        if (this.batchOptions.length > 0) {
          const defaultBatch = this.batchOptions.find((item) => item === "普通本科") || this.batchOptions[0];
          this.selectedBatch = defaultBatch;
        }
        common_vendor.index.__f__("log", "at pages/plan/index.vue:333", "批次列表处理结果:", this.batchOptions, "选中:", this.selectedBatch);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/plan/index.vue:335", "加载批次列表失败:", error);
        this.batchOptions = [];
      } finally {
        if (showLoadingFlag)
          this.hideLoading();
      }
    },
    confirmFilter() {
      this.closeFilter();
      this.loadPlanData(false);
    },
    // 显示 loading（带计数器，避免重复弹窗）
    showLoading(title = "加载中...") {
      if (this.loadingCount > 5) {
        this.loadingCount = 0;
        common_vendor.index.hideLoading();
      }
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
    // 加载科类列表
    async loadCategoryList(showLoadingFlag = false) {
      try {
        common_vendor.index.__f__("log", "at pages/plan/index.vue:367", "开始加载科类列表...");
        if (showLoadingFlag)
          this.showLoading();
        const params = {
          year: this.selectedYear,
          area: this.selectedArea
        };
        const res = await this.$http.get("/app-api/cms/admission-plan/subjectList", params, { showLoading: false });
        common_vendor.index.__f__("log", "at pages/plan/index.vue:378", "科类列表数据:", res);
        this.categoryOptions = res || [];
        if (this.categoryOptions.length > 0) {
          const defaultCategory = this.categoryOptions.find((item) => item === "物理+化学") || this.categoryOptions[0];
          this.selectedCategory = defaultCategory;
        }
        common_vendor.index.__f__("log", "at pages/plan/index.vue:388", "科类选项:", this.categoryOptions, "选中:", this.selectedCategory);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/plan/index.vue:390", "加载科类列表失败:", error);
        this.categoryOptions = [];
      } finally {
        if (showLoadingFlag)
          this.hideLoading();
      }
    },
    // 搜索输入
    onSearchInput(e) {
      this.searchKeyword = e.detail.value;
    },
    // 确认搜索
    onSearchConfirm() {
      this.loadPlanData(false);
    },
    // 加载招生计划数据
    async loadPlanData(showLoadingFlag = false) {
      if (this.loading)
        return;
      this.loading = true;
      if (showLoadingFlag)
        this.showLoading();
      try {
        const params = {
          area: this.selectedArea || "",
          yearPlan: parseInt(this.selectedYear) || 2026,
          subject: this.selectedCategory || "",
          batch: this.selectedBatch || "",
          major: this.searchKeyword || ""
        };
        common_vendor.index.__f__("log", "at pages/plan/index.vue:420", "请求参数:", params);
        const res = await this.$http.post("/app-api/cms/admission-plan/list", params, { showLoading: false });
        common_vendor.index.__f__("log", "at pages/plan/index.vue:423", "招生计划数据:", res);
        let listData = [];
        if (Array.isArray(res)) {
          listData = res;
        } else if (res && res.list) {
          listData = res.list;
        } else if (res && res.data && Array.isArray(res.data)) {
          listData = res.data;
        }
        common_vendor.index.__f__("log", "at pages/plan/index.vue:436", "提取的列表数据条数:", listData.length);
        if (listData.length > 0) {
          this.majorList = listData.map((item) => ({
            name: item.major || "-",
            // 专业名称
            count: item.quota || 0,
            // 招生计划
            tuition: item.tuition || 0
            // 学费
          }));
          common_vendor.index.__f__("log", "at pages/plan/index.vue:446", "赋值后的 majorList 长度:", this.majorList.length);
          this.overviewData = {
            majorCount: listData.length,
            planCount: this.majorList.reduce((sum, item) => sum + (item.count || 0), 0)
          };
        } else {
          common_vendor.index.__f__("log", "at pages/plan/index.vue:455", "没有提取到列表数据");
          this.majorList = [];
          this.overviewData = { majorCount: 0, planCount: 0 };
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/plan/index.vue:460", "加载招生计划失败:", error);
        common_vendor.index.showToast({
          title: "加载失败",
          icon: "none"
        });
      } finally {
        this.loading = false;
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
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "ce"),
    d: common_assets._imports_1$1,
    e: common_assets._imports_2$1,
    f: common_vendor.t($options.filterText),
    g: common_vendor.o((...args) => $options.openFilter && $options.openFilter(...args), "21"),
    h: common_assets._imports_3,
    i: common_vendor.o([($event) => $data.searchKeyword = $event.detail.value, (...args) => $options.onSearchInput && $options.onSearchInput(...args)], "42"),
    j: common_vendor.o((...args) => $options.onSearchConfirm && $options.onSearchConfirm(...args), "ce"),
    k: $data.searchKeyword,
    l: common_vendor.t($data.overviewData.majorCount),
    m: common_vendor.t($data.overviewData.planCount),
    n: $data.majorList.length === 0
  }, $data.majorList.length === 0 ? {} : {
    o: common_vendor.f($data.majorList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.t(item.count),
        c: common_vendor.t(item.tuition),
        d: index
      };
    })
  }, {
    p: $data.showFilter
  }, $data.showFilter ? {
    q: common_vendor.f($data.yearOptions, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.selectedYear === item ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.selectYear(item), index)
      };
    }),
    r: common_vendor.f($data.areaOptions, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.selectedArea === item ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.selectArea(item), index)
      };
    }),
    s: common_vendor.f($data.batchOptions, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.selectedBatch === item ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.selectBatch(item), index)
      };
    }),
    t: common_vendor.f($data.categoryOptions, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: $data.selectedCategory === item ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.selectCategory(item), index)
      };
    }),
    v: common_vendor.o((...args) => $options.closeFilter && $options.closeFilter(...args), "58"),
    w: common_vendor.o((...args) => $options.confirmFilter && $options.confirmFilter(...args), "94"),
    x: common_vendor.o(() => {
    }, "d7"),
    y: common_vendor.o((...args) => $options.closeFilter && $options.closeFilter(...args), "e5")
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d8d50c43"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/plan/index.js.map
