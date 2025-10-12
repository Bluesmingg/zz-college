"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      current: 0,
      tabHeight: 0,
      show: false,
      title: "Hello",
      list: [
        {
          name: "全部",
          label: "全部",
          value: "area"
        },
        {
          name: "年份",
          label: "年份",
          value: "yearPlan"
        },
        {
          name: "科类",
          label: "科类"
        },
        {
          name: "校区",
          label: "校区"
        }
      ],
      family: [
        {
          name: "物理类"
        },
        {
          name: "历史类"
        },
        {
          name: "艺术（物理类）"
        },
        {
          name: "艺术（历史类）"
        },
        {
          name: "体育（物理类）"
        }
      ],
      campus: [
        {
          name: "柳东校区"
        },
        {
          name: "柳石校区"
        },
        {
          name: "文昌校区"
        }
      ],
      params: {
        pageNo: 1,
        pageSize: 10,
        area: "",
        yearPlan: "",
        batch: "",
        subject: "",
        major: ""
      },
      dataList: [],
      city: [],
      changeCity: {}
    };
  },
  onLoad() {
    this.initSearch();
    this.getArea();
    this.getData();
  },
  onReady() {
  },
  onShow() {
    this.getEleHeight(".u-sticky-doc", "tabHeight");
  },
  methods: {
    countData(data, field) {
      return data.reduce((sum, item) => sum + item[field], 0);
    },
    initSearch() {
      let defaultData = {
        area: "广西壮族自治区",
        yearPlan: (/* @__PURE__ */ new Date()).getFullYear()
      }, listIndex = 0;
      Object.keys(defaultData).forEach((item, index) => {
        common_vendor.index.__f__("log", "at pages/plan/index.vue:206", item);
        listIndex = this.list.findIndex((map) => map.value == item);
        this.current = listIndex;
        this.onHandleYearSelect(defaultData[item], item);
      });
    },
    async getArea() {
      const rlt = await this.$http.get("/app-api/cms/admission-plan/areaList", {});
      this.city = rlt;
    },
    onHandleYearSelect(item, field) {
      this.params[field] = this.params[field] == item ? "" : item;
      this.list[this.current].name = this.list[this.current].name == item ? this.list[this.current].label : item;
      this.show = false;
    },
    getYear() {
      const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
      const recentYears = [];
      for (let i = 0; i < 5; i++) {
        recentYears.push(currentYear - i);
      }
      return recentYears;
    },
    onHandleToSelect(item) {
      this.changeCity = item;
      this.show = false;
      this.list[this.current].name = item.name;
    },
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 300),
    getEleHeight(dom, field) {
      common_vendor.index.createSelectorQuery().in(this).select(dom).boundingClientRect((data) => {
        this[field] = data.height + "px";
      }).exec();
    },
    async getData() {
      common_vendor.index.__f__("log", "at pages/plan/index.vue:251", "响应前", this.params);
      const res = await this.$http.post("/app-api/cms/admission-plan/list", this.params);
      common_vendor.index.__f__("log", "at pages/plan/index.vue:253", "响应后", this.params);
      this.dataList = res || [];
    },
    async getAreaTree() {
      const res = await this.$http.get("/app-api/system/area/tree", {});
      this.city = res;
    }
  }
};
if (!Array) {
  const _easycom_u_search2 = common_vendor.resolveComponent("u-search");
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  const _easycom_u_popup2 = common_vendor.resolveComponent("u-popup");
  (_easycom_u_search2 + _easycom_u_icon2 + _easycom_u_sticky2 + _easycom_u_popup2)();
}
const _easycom_u_search = () => "../../uni_modules/uview-plus/components/u-search/u-search.js";
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
const _easycom_u_popup = () => "../../uni_modules/uview-plus/components/u-popup/u-popup.js";
if (!Math) {
  (_easycom_u_search + _easycom_u_icon + _easycom_u_sticky + _easycom_u_popup)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.getData),
    b: common_vendor.o($options.getData),
    c: common_vendor.o(($event) => $data.params.major = $event),
    d: common_vendor.p({
      showAction: true,
      actionText: "搜索",
      placeholder: "请输入专业名称",
      modelValue: $data.params.major
    }),
    e: common_vendor.f($data.list, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: "d8d50c43-2-" + i0 + ",d8d50c43-1",
        c: index,
        d: common_vendor.n(index == 0 ? "rs" : ""),
        e: common_vendor.n(index > 0 ? "jc" : ""),
        f: common_vendor.o(($event) => (!$data.show ? $data.show = true : $data.show = true, $data.current = index), index)
      };
    }),
    f: common_vendor.p({
      name: "arrow-down",
      size: "12",
      color: "#00618E45"
    }),
    g: common_vendor.p({
      zIndex: 1e4,
      bgColor: "#ffffff"
    }),
    h: $data.current == 0
  }, $data.current == 0 ? {
    i: common_vendor.f($data.city, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: common_vendor.o(($event) => ($options.onHandleYearSelect(item, "area"), $options.getData())),
        c: common_vendor.n($data.list[$data.current].name == item ? "years-item-action" : "")
      };
    })
  } : {}, {
    j: $data.current == 1
  }, $data.current == 1 ? {
    k: common_vendor.f($options.getYear(), (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: common_vendor.o(($event) => ($options.onHandleYearSelect(item, "yearPlan"), $options.getData())),
        c: common_vendor.n($data.list[$data.current].name == item ? "years-item-action" : "")
      };
    })
  } : {}, {
    l: $data.current == 2
  }, $data.current == 2 ? {
    m: common_vendor.f($data.family, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.o(($event) => ($options.onHandleYearSelect(item.name, "subject"), $options.getData())),
        c: common_vendor.n($data.list[$data.current].name == item.name ? "years-item-action" : "")
      };
    })
  } : {}, {
    n: $data.current == 3
  }, $data.current == 3 ? {
    o: common_vendor.f($data.campus, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.o(($event) => ($options.onHandleYearSelect(item.name, "campus"), $options.getData())),
        c: common_vendor.n($data.list[$data.current].name == item.name ? "years-item-action" : "")
      };
    })
  } : {}, {
    p: common_vendor.o(_ctx.close),
    q: common_vendor.o(_ctx.open),
    r: common_vendor.p({
      show: $data.show,
      mode: "top",
      overlay: false,
      topDistance: $data.tabHeight,
      zIndex: 9999
    }),
    s: common_vendor.t($data.dataList.length),
    t: common_vendor.t($options.countData($data.dataList, "quota")),
    v: common_vendor.f($data.dataList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.major),
        b: common_vendor.t(item.quota || 0),
        c: common_vendor.t(item.tuition || 0)
      };
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d8d50c43"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/plan/index.js.map
