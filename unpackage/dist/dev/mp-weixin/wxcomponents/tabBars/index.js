"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  props: {
    value: ""
  },
  data() {
    return {};
  },
  onLoad() {
    common_vendor.index.__f__("log", "at wxcomponents/tabBars/index.vue:84", "this.value", this.value);
  },
  methods: {
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
      common_vendor.index.__f__("log", "at wxcomponents/tabBars/index.vue:89", "--", txt);
    }, 1e3)
  }
};
if (!Array) {
  const _easycom_up_tabbar_item2 = common_vendor.resolveComponent("up-tabbar-item");
  const _easycom_up_tabbar2 = common_vendor.resolveComponent("up-tabbar");
  (_easycom_up_tabbar_item2 + _easycom_up_tabbar2)();
}
const _easycom_up_tabbar_item = () => "../../uni_modules/uview-plus/components/u-tabbar-item/u-tabbar-item.js";
const _easycom_up_tabbar = () => "../../uni_modules/uview-plus/components/u-tabbar/u-tabbar.js";
if (!Math) {
  (_easycom_up_tabbar_item + _easycom_up_tabbar)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_assets._imports_1,
    c: common_vendor.o(($event) => _ctx.$onHandleSwPage("/pages/index/index")),
    d: common_vendor.p({
      text: "首页"
    }),
    e: common_assets._imports_2,
    f: common_assets._imports_3,
    g: common_vendor.o(($event) => _ctx.$onHandleSwPage("/pages/majorsInfo/listTabbar")),
    h: common_vendor.p({
      text: "学院专业"
    }),
    i: common_vendor.p({
      bulge: true,
      imgUrl: "https://cdn.gxhuizhao.com/20250805/mini-program-tabbar-yes_1754379671344.png",
      bulgeStyle: "width:  48px; height: 48px; margin-top: -24px; border-radius: 48px; border: 2px solid #fff",
      text: "学校",
      icon: "play-right"
    }),
    j: common_assets._imports_4,
    k: common_assets._imports_5,
    l: common_vendor.o(($event) => _ctx.$onHandleSwPage("/pages/admission/list")),
    m: common_vendor.p({
      text: "招生动态"
    }),
    n: common_assets._imports_6,
    o: common_assets._imports_7,
    p: common_vendor.o(($event) => _ctx.$onHandleSwPage("/pages/mine/index")),
    q: common_vendor.p({
      text: "我的"
    }),
    r: common_vendor.p({
      value: $props.value,
      fixed: true,
      placeholder: false,
      safeAreaInsetBottom: true,
      activeColor: "#00618E"
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-12b93076"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/wxcomponents/tabBars/index.js.map
