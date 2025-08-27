"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello",
      headerHeight: 60,
      navBar: false,
      list: []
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
    makePhoneCall(phone) {
      const phoneNumber = phone;
      common_vendor.index.makePhoneCall({
        phoneNumber,
        success: function() {
          common_vendor.index.__f__("log", "at pages/contact/detail.vue:172", "拨打电话成功");
        },
        fail: function(res) {
          common_vendor.index.__f__("log", "at pages/contact/detail.vue:175", "拨打电话失败：", res);
        }
      });
    },
    groupBy(array, field) {
      return array.reduce((result, item) => {
        const key = item[field];
        if (!result[key]) {
          result[key] = [];
        }
        result[key].push(item);
        return result;
      }, {});
    },
    async getData(params) {
      const rlt = await this.$http.post("/app-api/cms/contact/get_json_url", params);
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        const gb = this.groupBy(res, "sort");
        this.list = gb;
      }
    },
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 300),
    extractPhoneNumbers(text) {
      const mobileRegex = /1[3-9]\d{9}/g;
      const landlineRegex = /(?:0\d{2,3}[-.\s]?)?\d{7,8}(?:[-.\s]?\d{1,4})?/g;
      const mobiles = [...new Set(text.match(mobileRegex) || [])];
      const landlines = [...new Set(text.match(landlineRegex) || [])];
      const filteredLandlines = landlines.filter((landline) => {
        const cleaned = landline.replace(/\D/g, "");
        return !(cleaned.length === 11 && cleaned.startsWith("1"));
      });
      return {
        mobiles,
        landlines: filteredLandlines
      };
    }
  }
};
if (!Array) {
  const _easycom_u_navbar2 = common_vendor.resolveComponent("u-navbar");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  (_easycom_u_navbar2 + _easycom_u_sticky2)();
}
const _easycom_u_navbar = () => "../../uni_modules/uview-plus/components/u-navbar/u-navbar.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
if (!Math) {
  (_easycom_u_navbar + _easycom_u_sticky)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(_ctx.rightClick),
    b: common_vendor.p({
      title: "联系招办",
      autoBack: true,
      bgColor: !$data.navBar ? "#ffffff00" : "#ffffff",
      leftIconColor: !$data.navBar ? "#ffffff" : "#333333",
      titleColor: !$data.navBar ? "#ffffff" : "#333333"
    }),
    c: common_vendor.f($data.list, (item, index, i0) => {
      return {
        a: common_vendor.f(item, (itemChild, indexChild, i1) => {
          return common_vendor.e({
            a: itemChild.imageUrl,
            b: common_vendor.t(itemChild.title),
            c: itemChild.sort == 1
          }, itemChild.sort == 1 ? {
            d: common_vendor.f($options.extractPhoneNumbers(itemChild.telNumber || itemChild.content).landlines, (iss, ig, i2) => {
              return {
                a: common_vendor.t(iss),
                b: common_vendor.o(($event) => $options.makePhoneCall(iss))
              };
            })
          } : itemChild.sort == 1 ? {
            f: common_vendor.t(itemChild.telNumber || itemChild.content)
          } : itemChild.sort == 4 ? {
            h: itemChild.imageUrl
          } : {
            i: common_vendor.t(itemChild.telNumber || itemChild.content)
          }, {
            e: itemChild.sort == 1,
            g: itemChild.sort == 4,
            j: itemChild.sort == 1
          }, itemChild.sort == 1 ? {
            k: common_vendor.o(($event) => $options.makePhoneCall($options.extractPhoneNumbers(itemChild.telNumber || itemChild.content).landlines[0] || ""), indexChild)
          } : {}, {
            l: indexChild
          });
        }),
        b: index
      };
    }),
    d: $data.headerHeight + "px"
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e1b3454e"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/contact/detail.js.map
