"use strict";
const utils_common = require("../../utils/common.js");
const common_vendor = require("../../common/vendor.js");
const tabbar = () => "../../wxcomponents/tabBars/index.js";
const _sfc_main = {
  // 注册组件
  components: {
    tabbar
  },
  data() {
    return {
      collegeList: []
    };
  },
  onLoad() {
    this.getData();
  },
  methods: {
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 1e3),
    async getData() {
      const rlt = await this.$http.post("/app-api/cms/categoryList/getJsonUrl", { param: "categoryType=1" });
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        this.collegeList = res;
      }
    }
  }
};
if (!Array) {
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  const _component_tabbar = common_vendor.resolveComponent("tabbar");
  (_easycom_u_icon2 + _component_tabbar)();
}
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_u_icon();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.collegeList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/majors/indexDetail?" + item.param)),
        c: common_vendor.f(item.children, (itemChild, indexChild, i1) => {
          return {
            a: common_vendor.t(itemChild.title),
            b: "0d114c03-0-" + i0 + "-" + i1,
            c: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/majorsInfo/index?" + itemChild.param), index)
          };
        }),
        d: index
      };
    }),
    b: common_vendor.p({
      name: "arrow-right",
      size: "14",
      color: "#E19559"
    }),
    c: common_vendor.p({
      value: 1
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/majorsInfo/listTabbar.js.map
