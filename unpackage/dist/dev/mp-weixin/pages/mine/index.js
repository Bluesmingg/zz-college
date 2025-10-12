"use strict";
const common_vendor = require("../../common/vendor.js");
const tabbar = () => "../../wxcomponents/tabBars/index.js";
const _sfc_main = {
  // 注册组件
  components: {
    tabbar
  },
  data() {
    return {
      title: "Hello",
      headerHeight: 60
    };
  },
  onLoad() {
    const rlt = common_vendor.index.getStorageSync("headerInfo") || "";
    this.headerHeight = rlt ? rlt.navBarHeight + rlt.statusBarHeight : 60;
  },
  // 自定义分享内容
  onShareAppMessage(res) {
    return {
      title: "广西科技大学",
      // 分享标题
      path: "/pages/index/index",
      // 分享路径（必须是当前小程序内的页面）
      imageUrl: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-banner_1753082773147.png"
      // 分享封面图（建议尺寸 5:4，300*240px）
      // desc: '这是分享的描述信息' // 可选，部分场景会显示
    };
  },
  // 若需要支持分享到朋友圈（微信小程序 2.11.3+）
  onShareTimeline() {
    return {
      title: "分享到朋友圈",
      query: "id=123"
      // 页面参数
      // imageUrl: '/static/share-cover.png' // 封面图（建议 1200*630px）
    };
  },
  methods: {
    goPage() {
      common_vendor.index.navigateTo({
        url: "/pages/mine/webview"
      });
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
    a: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    b: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/contact/detail")),
    c: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    d: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/contact/index")),
    e: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    f: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    g: $data.headerHeight + "px",
    h: common_vendor.p({
      value: 4
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/index.js.map
