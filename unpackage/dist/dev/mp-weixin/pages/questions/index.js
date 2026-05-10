"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      searchTxt: "学校",
      data: [],
      isSearch: true,
      loadList: false,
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
  methods: {
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
      common_vendor.index.__f__("log", "at pages/questions/index.vue:77", "--", txt);
    }, 1e3),
    // 设置字符串中关键字高亮
    highlightText(text) {
      if (!this.searchTxt)
        return text;
      const regex = new RegExp(this.searchTxt, "gi");
      return text.replace(regex, (match) => `<span style="color: #E19559; font-weight: bold">${match}</span>`);
    }
  },
  // 自定义分享内容
  onShareAppMessage(res) {
  },
  // 若需要支持分享到朋友圈（微信小程序 2.11.3+）
  onShareTimeline() {
  }
};
if (!Array) {
  const _easycom_u_navbar2 = common_vendor.resolveComponent("u-navbar");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  const _easycom_up_empty2 = common_vendor.resolveComponent("up-empty");
  const _easycom_up_search2 = common_vendor.resolveComponent("up-search");
  (_easycom_u_navbar2 + _easycom_u_sticky2 + _easycom_up_empty2 + _easycom_up_search2)();
}
const _easycom_u_navbar = () => "../../uni_modules/uview-plus/components/u-navbar/u-navbar.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
const _easycom_up_empty = () => "../../uni_modules/uview-plus/components/u-empty/u-empty.js";
const _easycom_up_search = () => "../../uni_modules/uview-plus/components/u-search/u-search.js";
if (!Math) {
  (_easycom_u_navbar + _easycom_u_sticky + _easycom_up_empty + _easycom_up_search)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(_ctx.rightClick, "cc"),
    b: common_vendor.p({
      title: "院系专业",
      autoBack: true,
      bgColor: !$data.navBar ? "#ffffff00" : "#ffffff",
      leftIconColor: !$data.navBar ? "#333333" : "#333333",
      titleColor: !$data.navBar ? "#333333" : "#333333"
    }),
    c: !$data.isSearch
  }, !$data.isSearch ? {
    d: _ctx.$formatRichTextImage($options.highlightText("学校承认哪些政策性加分？在专业录取时算加分吗？招生"))
  } : common_vendor.e({
    e: !$data.loadList && $data.data.length === 0
  }, !$data.loadList && $data.data.length === 0 ? {
    f: common_vendor.p({
      mode: "list",
      icon: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250729/mini-program-list-empty_1753795049608.png",
      width: _ctx.$vw(100),
      height: _ctx.$vw(100)
    })
  } : {}, {
    g: common_vendor.f($data.data, (item, index, i0) => {
      return {};
    }),
    h: _ctx.$formatRichTextImage($options.highlightText("学校承认哪些政策性加分？在专业录取时算加分吗？招生")),
    i: _ctx.$formatRichTextImage($options.highlightText("因2024年招生即将公布，为给予技能特长生更多的升学机会是啊，更好实现中高职教育衔接，构建现代更多的升学机会…"))
  }), {
    j: common_vendor.p({
      ["show-action"]: true,
      actionText: "搜索",
      animation: false
    }),
    k: $data.headerHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 7;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/questions/index.js.map
