"use strict";
const common_vendor = require("../../common/vendor.js");
const tabbar = () => "../../wxcomponents/tabBars/index.js";
const _sfc_main = {
  // ע�����
  components: {
    tabbar
  },
  data() {
    return {
      title: "Hello"
    };
  },
  onLoad() {
  },
  methods: {}
};
if (!Array) {
  const _component_tabbar = common_vendor.resolveComponent("tabbar");
  _component_tabbar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      value: 3
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/enrollment/index.js.map
