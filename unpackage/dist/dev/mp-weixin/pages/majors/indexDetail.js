"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello",
      headerHeight: 30,
      list5: [{
        name: "学院简介"
      }, {
        name: "院系专业"
      }],
      currentIndex: 0,
      data: {},
      options: {}
    };
  },
  onLoad(options) {
    this.options = options;
    this.getData();
  },
  onReady() {
  },
  methods: {
    changeTabs({ index }) {
      this.currentIndex = index;
    },
    async getData() {
      const rlt = await this.$http.post("/app-api/cms/categoryDetail/getJsonUrl", { param: `categoryType=${this.options.categoryType}&categoryId=${this.options.categoryId}` });
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        this.data = res;
      }
    },
    handleToPage(url) {
      common_vendor.index.navigateTo({
        url,
        fail: (err) => {
          common_vendor.index.__f__("log", "at pages/majors/indexDetail.vue:101", err);
        }
      });
    }
  },
  // 自定义分享内�?
  onShareAppMessage(res) {
  },
  // 若需要支持分享到朋友圈（微信小程�?2.11.3+�?
  onShareTimeline() {
  }
};
if (!Array) {
  const _easycom_u_tabs2 = common_vendor.resolveComponent("u-tabs");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  (_easycom_u_tabs2 + _easycom_u_sticky2 + _easycom_u_icon2)();
}
const _easycom_u_tabs = () => "../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  (_easycom_u_tabs + _easycom_u_sticky + _easycom_u_icon)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.data.imageUrl || "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-kd-logo_1753082811416.png",
    b: common_vendor.t($data.data.title),
    c: $data.data.en
  }, $data.data.en ? {
    d: common_vendor.t($data.data.en || "School of Mechanical and Automotive Engineering")
  } : {}, {
    e: common_vendor.o($options.changeTabs, "64"),
    f: common_vendor.p({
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
    g: common_vendor.p({
      bgColor: "#F0F3F5"
    }),
    h: $data.currentIndex === 0
  }, $data.currentIndex === 0 ? {
    i: _ctx.$formatRichTextImage($data.data.content)
  } : {}, {
    j: $data.currentIndex === 1
  }, $data.currentIndex === 1 ? {
    k: common_vendor.f($data.data.children, (item, index, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: "676ba2d3-2-" + i0,
        c: index,
        d: common_vendor.n(index > 0 ? "mt12" : ""),
        e: common_vendor.o(($event) => $options.handleToPage("/pages/majorsInfo/index?" + item.param), index)
      };
    }),
    l: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    })
  } : {}, {
    m: $data.headerHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-676ba2d3"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/majors/indexDetail.js.map
