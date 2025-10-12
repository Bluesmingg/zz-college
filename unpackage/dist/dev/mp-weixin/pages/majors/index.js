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
      headerHeight: 60,
      list5: [{
        name: "学院简介"
      }, {
        name: "院系专业"
      }],
      currentIndex: 0,
      data: {},
      options: {},
      headerHeight: 60,
      navBar: false
    };
  },
  onPageScroll(e) {
    if (e.scrollTop > 50) {
      this.navBar = true;
    } else {
      this.navBar = false;
    }
  },
  onLoad(options) {
    this.options = options;
    this.getData();
  },
  onReady() {
    const rlt = common_vendor.index.getStorageSync("headerInfo") || "";
    this.headerHeight = rlt ? rlt.navBarHeight + rlt.statusBarHeight : 60;
  },
  methods: {
    changeTabs({ index }) {
      this.currentIndex = index;
    },
    async getData() {
      const rlt = await this.$http.post("/app-api/cms/categoryDetail/getJsonUrl", { param: `categoryType=1&=${this.options.categoryId}` });
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        this.data = res;
      }
    },
    handleToPage(url) {
      common_vendor.index.navigateTo({
        url,
        fail: (err) => {
          common_vendor.index.__f__("log", "at pages/majors/index.vue:131", err);
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_u_navbar2 = common_vendor.resolveComponent("u-navbar");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  const _easycom_u_tabs2 = common_vendor.resolveComponent("u-tabs");
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  (_easycom_u_navbar2 + _easycom_u_sticky2 + _easycom_u_tabs2 + _easycom_u_icon2)();
}
const _easycom_u_navbar = () => "../../uni_modules/uview-plus/components/u-navbar/u-navbar.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
const _easycom_u_tabs = () => "../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  (_easycom_u_navbar + _easycom_u_sticky + _easycom_u_tabs + _easycom_u_icon)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(_ctx.rightClick),
    b: common_vendor.p({
      title: "",
      autoBack: true,
      bgColor: !$data.navBar ? "#ffffff00" : "#ffffff",
      leftIconColor: !$data.navBar ? "#333333" : "#333333",
      titleColor: !$data.navBar ? "#333333" : "#333333"
    }),
    c: $data.data.imageUrl || "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-kd-logo_1753082811416.png",
    d: common_vendor.t($data.data.title),
    e: $data.data.en
  }, $data.data.en ? {
    f: common_vendor.t($data.data.en || "School of Mechanical and Automotive Engineering")
  } : {}, {
    g: common_vendor.o($options.changeTabs),
    h: common_vendor.p({
      list: $data.list5,
      lineColor: "#ffffff",
      lineWidth: "0",
      activeStyle: {
        color: "#303133",
        background: "#ffffff",
        fontWeight: "bold",
        transform: "scale(1.05)"
      },
      inactiveStyle: {
        color: "#606266",
        transform: "scale(1)",
        padding: "8px 12px"
      },
      itemStyle: "padding-left: 4px; padding-right: 4px;'"
    }),
    i: common_vendor.p({
      bgColor: "#F0F3F5"
    }),
    j: $data.currentIndex === 0
  }, $data.currentIndex === 0 ? {
    k: _ctx.$formatRichTextImage($data.data.content)
  } : {}, {
    l: $data.currentIndex === 1
  }, $data.currentIndex === 1 ? {
    m: common_vendor.f($data.data.children, (item, index, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: "071ed0d0-4-" + i0,
        c: index,
        d: common_vendor.n(index > 0 ? "mt12" : ""),
        e: common_vendor.o(($event) => $options.handleToPage("/pages/majorsInfo/index?id=x"), index)
      };
    }),
    n: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    })
  } : {}, {
    o: $data.headerHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-071ed0d0"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/majors/index.js.map
