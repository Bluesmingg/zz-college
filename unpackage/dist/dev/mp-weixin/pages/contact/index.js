"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      // 联系信息数据
      address: "广西壮族自治区南宁市龙亭路8号",
      phoneList: ["", "0771-5332888"],
      supervisionList: ["12315", "0771-5531315"],
      email: "ghyhzc@unn.edu.cn",
      website: "https://www.nnxy.edu.cn",
      // 导航坐标
      latitude: 22.7497,
      longitude: 108.452
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    this.loadContactInfo();
  },
  methods: {
    // 加载联系信息
    async loadContactInfo() {
      try {
        common_vendor.index.__f__("log", "at pages/contact/index.vue:147", "开始加载联系信息...");
        const res = await this.$http.post("/app-api/cms/contact/get_json_url", {});
        common_vendor.index.__f__("log", "at pages/contact/index.vue:149", "联系信息接口返回:", res);
        let data = res;
        if (typeof res === "string" && res.trim().startsWith("http")) {
          common_vendor.index.__f__("log", "at pages/contact/index.vue:154", "检测到URL，二次请求:", res);
          const jsonRes = await this.$http.get(res, {});
          data = jsonRes;
        }
        if (Array.isArray(data)) {
          this.phoneList = [];
          this.supervisionList = [];
          data.forEach((item) => {
            if (item.infoType === 1) {
              if (item.title === "学校地址") {
                this.address = item.content;
              } else if (item.title === "电子邮箱") {
                this.email = item.content;
              } else if (item.title === "学校网址") {
                this.website = item.content;
              }
            } else if (item.infoType === 2) {
              if (item.title === "招生电话") {
                this.phoneList.push(item.telNumber);
              } else if (item.title === "监督电话") {
                this.supervisionList.push(item.telNumber);
              }
            }
          });
          common_vendor.index.__f__("log", "at pages/contact/index.vue:186", "联系信息加载完成:", {
            address: this.address,
            phoneList: this.phoneList,
            supervisionList: this.supervisionList,
            email: this.email,
            website: this.website
          });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/contact/index.vue:195", "加载联系信息失败:", error);
      }
    },
    // 打开导航
    openNavigation() {
      common_vendor.index.openLocation({
        latitude: this.latitude,
        longitude: this.longitude,
        name: "南宁学院",
        address: this.address,
        success: () => {
          common_vendor.index.__f__("log", "at pages/contact/index.vue:209", "打开导航成功");
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/contact/index.vue:212", "打开导航失败:", err);
          common_vendor.index.showToast({ title: "打开导航失败", icon: "none" });
        }
      });
    },
    // 拨打电话
    makePhoneCall(phoneNumber) {
      common_vendor.index.makePhoneCall({
        phoneNumber,
        success: () => {
          common_vendor.index.__f__("log", "at pages/contact/index.vue:222", "拨打电话成功:", phoneNumber);
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/contact/index.vue:225", "拨打电话失败:", err);
          common_vendor.index.showToast({ title: "拨打电话失败", icon: "none" });
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_custom_tabbar2 = common_vendor.resolveComponent("custom-tabbar");
  _easycom_custom_tabbar2();
}
const _easycom_custom_tabbar = () => "../../components/custom-tabbar/custom-tabbar.js";
if (!Math) {
  _easycom_custom_tabbar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_1$1,
    c: common_vendor.t($data.address),
    d: common_assets._imports_1$2,
    e: common_vendor.o((...args) => $options.openNavigation && $options.openNavigation(...args), "a2"),
    f: common_vendor.f($data.phoneList, (phone, index, i0) => {
      return {
        a: common_vendor.t(phone),
        b: common_vendor.o(($event) => $options.makePhoneCall(phone), index),
        c: index,
        d: common_vendor.s(index > 0 ? "margin-top: 12rpx;" : "")
      };
    }),
    g: common_assets._imports_2$2,
    h: common_vendor.f($data.supervisionList, (phone, index, i0) => {
      return {
        a: common_vendor.t(phone),
        b: common_vendor.o(($event) => $options.makePhoneCall(phone), index),
        c: index,
        d: common_vendor.s(index > 0 ? "margin-top: 12rpx;" : "")
      };
    }),
    i: common_assets._imports_2$2,
    j: common_vendor.t($data.email),
    k: common_vendor.t($data.website),
    l: common_vendor.p({
      current: 3
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-78173e68"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/contact/index.js.map
