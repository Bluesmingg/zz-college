"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      collegeList: [],
      headerHeight: 60,
      navBar: false
    };
  },
  onLoad() {
    const rlt = common_vendor.index.getStorageSync("headerInfo") || "";
    this.headerHeight = rlt ? rlt.navBarHeight + rlt.statusBarHeight : 60;
    this.getData();
  },
  onPageScroll(e) {
    if (e.scrollTop > 50) {
      this.navBar = true;
    } else {
      this.navBar = false;
    }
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
  const _easycom_u_navbar2 = common_vendor.resolveComponent("u-navbar");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  (_easycom_u_navbar2 + _easycom_u_sticky2 + _easycom_u_icon2)();
}
const _easycom_u_navbar = () => "../../uni_modules/uview-plus/components/u-navbar/u-navbar.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  (_easycom_u_navbar + _easycom_u_sticky + _easycom_u_icon)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(_ctx.rightClick),
    b: common_vendor.p({
      title: "院系专业",
      autoBack: true,
      bgColor: !$data.navBar ? "#ffffff00" : "#ffffff",
      leftIconColor: !$data.navBar ? "#333333" : "#333333",
      titleColor: !$data.navBar ? "#333333" : "#333333"
    }),
    c: common_vendor.f($data.collegeList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/majors/indexDetail?" + item.param)),
        c: common_vendor.f(item.children, (itemChild, indexChild, i1) => {
          return {
            a: common_vendor.t(itemChild.title),
            b: "29406c45-2-" + i0 + "-" + i1,
            c: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/majorsInfo/index?" + itemChild.param), index)
          };
        }),
        d: index
      };
    }),
    d: common_vendor.p({
      name: "arrow-right",
      size: "14",
      color: "#E19559"
    }),
    e: $data.headerHeight + "px"
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/majorsInfo/list.js.map
