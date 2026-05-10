"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      formData: {
        nameOrNumber: "",
        idCard: ""
      },
      hasAgreed: false
      // 是否同意隐私政策
    };
  },
  computed: {
    // 是否可以提交
    canSubmit() {
      return this.hasAgreed && this.formData.nameOrNumber.trim() && this.formData.idCard.trim();
    }
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
  },
  methods: {
    // 切换同意状态
    toggleAgreement() {
      this.hasAgreed = !this.hasAgreed;
    },
    // 跳转到用户协议
    goToAgreement() {
      common_vendor.index.navigateTo({
        url: "/pages/agreement/index"
      });
    },
    // 跳转到隐私政策
    goToPrivacy() {
      common_vendor.index.navigateTo({
        url: "/pages/privacy/index"
      });
    },
    async handleSubmit() {
      if (!this.hasAgreed) {
        common_vendor.index.showToast({ title: "请先同意用户服务协议和隐私政策", icon: "none" });
        return;
      }
      if (!this.formData.nameOrNumber.trim()) {
        common_vendor.index.showToast({ title: "请输入姓名或考生号", icon: "none" });
        return;
      }
      if (!this.formData.idCard.trim()) {
        common_vendor.index.showToast({ title: "请输入身份证号", icon: "none" });
        return;
      }
      common_vendor.index.showLoading({
        title: "查询中...",
        mask: true
      });
      try {
        const data = await this.$http.post("/app-api/app/admissionMiniApp/login", {
          nameOrStudentId: this.formData.nameOrNumber,
          idCard: this.formData.idCard
        });
        common_vendor.index.__f__("log", "at pages/admission-query/index.vue:157", "查询成功数据:", data);
        common_vendor.index.hideLoading();
        common_vendor.index.navigateTo({
          url: `/pages/admission-result/index?studentName=${encodeURIComponent(data.studentName || "")}&studentId=${encodeURIComponent(data.studentId || "")}&enrollmentType=${encodeURIComponent(data.enrollmentType || "")}&major=${encodeURIComponent(data.major || "")}`
        });
        this.formData = {
          nameOrNumber: "",
          idCard: ""
        };
      } catch (error) {
        common_vendor.index.hideLoading();
        common_vendor.index.__f__("error", "at pages/admission-query/index.vue:172", "查询失败:", error);
        const errorMsg = error.msg || error.message || "查询失败，请重试";
        common_vendor.index.showToast({ title: errorMsg, icon: "none", duration: 3e3 });
      }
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
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_1$1,
    c: common_assets._imports_1$4,
    d: common_assets._imports_2$3,
    e: common_vendor.o([($event) => $data.formData.nameOrNumber = $event.detail.value, (...args) => _ctx.validateName && _ctx.validateName(...args)], "da"),
    f: $data.formData.nameOrNumber,
    g: common_assets._imports_3$1,
    h: common_vendor.o([($event) => $data.formData.idCard = $event.detail.value, (...args) => _ctx.validateIdCard && _ctx.validateIdCard(...args)], "f8"),
    i: $data.formData.idCard,
    j: $data.hasAgreed
  }, $data.hasAgreed ? {} : {}, {
    k: $data.hasAgreed ? 1 : "",
    l: common_vendor.o((...args) => $options.goToAgreement && $options.goToAgreement(...args), "15"),
    m: common_vendor.o((...args) => $options.goToPrivacy && $options.goToPrivacy(...args), "45"),
    n: common_vendor.o((...args) => $options.toggleAgreement && $options.toggleAgreement(...args), "18"),
    o: !$options.canSubmit ? 1 : "",
    p: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args), "09"),
    q: common_vendor.p({
      current: 2
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-13e86cfd"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/admission-query/index.js.map
