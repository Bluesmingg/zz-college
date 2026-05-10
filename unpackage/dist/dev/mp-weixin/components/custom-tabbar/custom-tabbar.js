"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "CustomTabbar",
  props: {
    current: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      tabList: [
        {
          pagePath: "/pages/index/index",
          iconPath: "/static/image/home.png",
          selectedIconPath: "/static/image/home-select.png",
          text: "首页"
        },
        {
          pagePath: "/pages/school/info",
          iconPath: "/static/image/major.png",
          selectedIconPath: "/static/image/major-select.png",
          text: "走进南院"
        },
        {
          pagePath: "/pages/admission-query/index",
          iconPath: "/static/image/status.png",
          selectedIconPath: "/static/image/status-select.png",
          text: "录取查询"
        },
        {
          pagePath: "/pages/contact/index",
          iconPath: "/static/image/mine.png",
          selectedIconPath: "/static/image/mine-select.png",
          text: "联系我们"
        }
      ]
    };
  },
  methods: {
    switchTab(index, path) {
      if (this.current === index)
        return;
      common_vendor.index.switchTab({
        url: path,
        fail: (err) => {
          common_vendor.index.__f__("error", "at components/custom-tabbar/custom-tabbar.vue:68", "切换tab失败:", err);
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.tabList, (item, index, i0) => {
      return {
        a: $props.current === index ? item.selectedIconPath : item.iconPath,
        b: common_vendor.t(item.text),
        c: $props.current === index ? 1 : "",
        d: index === 0 || index === 3 ? 1 : "",
        e: index,
        f: common_vendor.o(($event) => $options.switchTab(index, item.pagePath), index)
      };
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-51c48e3c"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/custom-tabbar/custom-tabbar.js.map
