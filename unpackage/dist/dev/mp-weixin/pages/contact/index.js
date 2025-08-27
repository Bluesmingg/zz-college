"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello",
      headerHeight: 60,
      navBar: false,
      data: []
    };
  },
  onLoad() {
    const rlt = common_vendor.index.getStorageSync("headerInfo") || "";
    this.headerHeight = rlt ? rlt.navBarHeight + rlt.statusBarHeight : 60;
    this.getData({});
  },
  onPageScroll(e) {
    if (e.scrollTop > 50) {
      this.navBar = true;
    } else {
      this.navBar = false;
    }
  },
  methods: {
    async getData(params) {
      const rlt = await this.$http.post("/app-api/cms/address/getJsonUrl", params);
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        this.data = res;
      }
    },
    extractCoordinates(coordString) {
      if (!coordString || typeof coordString !== "string") {
        return null;
      }
      const parts = coordString.split(",");
      if (parts.length !== 2) {
        return null;
      }
      const lat = parseFloat(parts[0]);
      const lng = parseFloat(parts[1]);
      if (isNaN(lat) || isNaN(lng)) {
        return null;
      }
      return {
        latitude: lat,
        longitude: lng
      };
    },
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 300),
    openMap(item) {
      const position = this.extractCoordinates(item.location);
      common_vendor.index.openLocation({
        latitude: position.latitude,
        // 目标纬度
        longitude: position.longitude,
        // 目标经度
        name: item.title,
        // 目标名称
        address: item.content || "",
        // 目标地址
        scale: 18,
        // 地图缩放级别，范围5-18
        // 成功回调
        success() {
          common_vendor.index.__f__("log", "at pages/contact/index.vue:118", "地图打开成功");
        },
        // 失败回调
        fail(err) {
          common_vendor.index.__f__("error", "at pages/contact/index.vue:123", "地图打开失败：", err);
          common_vendor.index.showToast({
            title: "打开地图失败，请稍后重试",
            icon: "none",
            duration: 2e3
          });
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_u_navbar2 = common_vendor.resolveComponent("u-navbar");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  const _easycom_u_empty2 = common_vendor.resolveComponent("u-empty");
  const _easycom_u_button2 = common_vendor.resolveComponent("u-button");
  (_easycom_u_navbar2 + _easycom_u_sticky2 + _easycom_u_empty2 + _easycom_u_button2)();
}
const _easycom_u_navbar = () => "../../uni_modules/uview-plus/components/u-navbar/u-navbar.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
const _easycom_u_empty = () => "../../uni_modules/uview-plus/components/u-empty/u-empty.js";
const _easycom_u_button = () => "../../uni_modules/uview-plus/components/u-button/u-button.js";
if (!Math) {
  (_easycom_u_navbar + _easycom_u_sticky + _easycom_u_empty + _easycom_u_button)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(_ctx.rightClick),
    b: common_vendor.p({
      title: "校区位置",
      autoBack: true,
      bgColor: !$data.navBar ? "#ffffff00" : "#ffffff",
      leftIconColor: !$data.navBar ? "#ffffff" : "#333333",
      titleColor: !$data.navBar ? "#ffffff" : "#333333"
    }),
    c: !$data.data.length
  }, !$data.data.length ? {
    d: common_vendor.p({
      marginTop: _ctx.$vw(64),
      mode: "list"
    })
  } : {
    e: common_vendor.f($data.data, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.title),
        b: common_vendor.t(item.content),
        c: item.location
      }, item.location ? {
        d: common_vendor.o(($event) => $options.openMap(item), index),
        e: "78173e68-3-" + i0,
        f: common_vendor.p({
          type: "warning",
          shape: "circle",
          icon: "map",
          size: "mini",
          text: "导航"
        })
      } : {}, {
        g: item.imageUrl,
        h: index
      });
    })
  }, {
    f: $data.headerHeight + "px"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-78173e68"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/contact/index.js.map
