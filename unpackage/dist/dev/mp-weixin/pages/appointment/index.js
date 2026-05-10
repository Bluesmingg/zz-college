"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      // 表单配置数据（从接口获取，预留）
      formConfig: null,
      // 动态表单数据
      formData: {},
      // 后端返回的字段列表
      fieldList: [],
      // 是否同意隐私政策
      hasAgreed: false
    };
  },
  computed: {
    // 是否可以提交
    canSubmit() {
      const requiredFieldsFilled = this.fieldList.filter((field) => field.visible !== false && field.required).every((field) => {
        const value = this.formData[field.fieldName];
        return value !== void 0 && value !== null && String(value).trim() !== "";
      });
      return this.hasAgreed && requiredFieldsFilled;
    }
  },
  methods: {
    // 获取表单字段列表
    async fetchFieldList() {
      try {
        const res = await this.$http.get("/app-api/app/form/field-list?formId=1", {}, {
          header: { "tenant-id": 167 }
        });
        if (res.length !== 0) {
          this.fieldList = res || [];
          common_vendor.index.__f__("log", "at pages/appointment/index.vue:164", "表单字段列表长度:", this.fieldList.length);
          common_vendor.index.__f__("log", "at pages/appointment/index.vue:165", "表单字段列表:", JSON.stringify(this.fieldList));
          this.fieldList.forEach((field, index) => {
            common_vendor.index.__f__("log", "at pages/appointment/index.vue:169", `字段${index}:`, field.fieldName, field.fieldLabel, "visible:", field.visible);
            if (field.visible !== false) {
              this.$set(this.formData, field.fieldName, field.defaultValue || "");
            }
          });
          common_vendor.index.__f__("log", "at pages/appointment/index.vue:175", "formData:", this.formData);
        } else {
          common_vendor.index.__f__("error", "at pages/appointment/index.vue:177", "获取字段列表失败:", res);
          common_vendor.index.showToast({ title: res.msg || "加载表单失败", icon: "none" });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/appointment/index.vue:181", "获取表单配置失败:", error);
        common_vendor.index.showToast({ title: "加载表单失败", icon: "none" });
      }
    },
    handleInput(field, value, fieldType) {
      if (fieldType === "number" || field === "phone" || field === "contact_phone") {
        value = value.replace(/[^\d]/g, "");
      }
      this.$set(this.formData, field, value);
    },
    validateForm() {
      const errors = [];
      this.fieldList.forEach((field) => {
        if (!field.visible)
          return;
        const value = this.formData[field.fieldName];
        if (field.required && !value) {
          errors.push(`请输入${field.fieldLabel}`);
          return;
        }
        if (value && field.validationRule && field.fieldName !== "license_plate") {
          try {
            const regex = new RegExp(field.validationRule);
            if (!regex.test(value)) {
              errors.push(field.validationMessage || `${field.fieldLabel}格式不正确`);
            }
          } catch (e) {
            common_vendor.index.__f__("error", "at pages/appointment/index.vue:217", "正则表达式错误:", e);
          }
        }
        if (value && field.minValue && value.length < parseInt(field.minValue)) {
          errors.push(`${field.fieldLabel}不能少于${field.minValue}个字符`);
        }
        if (value && field.maxValue && value.length > parseInt(field.maxValue)) {
          errors.push(`${field.fieldLabel}不能超过${field.maxValue}个字符`);
        }
      });
      return errors;
    },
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
      const errors = this.validateForm();
      if (errors.length > 0) {
        common_vendor.index.showToast({ title: errors[0], icon: "none" });
        return;
      }
      common_vendor.index.showLoading({ title: "提交中...", mask: true });
      try {
        const submitData = {
          id: Date.now(),
          formId: 1,
          submitData: { ...this.formData },
          remark: ""
        };
        const res = await this.$http.post("/app-api/app/form/submit", submitData);
        common_vendor.index.hideLoading();
        if (res.code === 0) {
          common_vendor.index.showToast({ title: "提交成功", icon: "success" });
          this.formData = {};
          this.fieldList = [];
          setTimeout(() => {
            common_vendor.index.switchTab({
              url: "/pages/index/index"
            });
          }, 1500);
        } else {
          common_vendor.index.showModal({
            title: "提交失败",
            content: res.msg || "请检查网络后重试",
            showCancel: false
          });
        }
      } catch (error) {
        common_vendor.index.hideLoading();
        common_vendor.index.__f__("error", "at pages/appointment/index.vue:299", "提交失败:", error);
        common_vendor.index.showModal({
          title: "提交失败",
          content: "网络连接异常，请检查网络后重试",
          showCancel: false
        });
      }
    },
    goBack() {
      common_vendor.index.navigateBack({
        fail: () => {
          common_vendor.index.switchTab({
            url: "/pages/index/index"
          });
        }
      });
    }
  },
  onLoad() {
    try {
      const info = common_vendor.index.getStorageSync("headerInfo");
      this.statusBarHeight = (info == null ? void 0 : info.statusBarHeight) || common_vendor.index.getSystemInfoSync().statusBarHeight || 20;
    } catch (e) {
      this.statusBarHeight = 20;
    }
    this.fetchFieldList();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "ce"),
    d: common_assets._imports_1$3,
    e: $data.fieldList.length > 0
  }, $data.fieldList.length > 0 ? {
    f: common_vendor.f($data.fieldList, (item, index, i0) => {
      return common_vendor.e({
        a: item.required
      }, item.required ? {} : {}, {
        b: common_vendor.t(String(index + 1).padStart(2, "0")),
        c: common_vendor.t(item.fieldLabel),
        d: item.fieldType === "text" || item.fieldType === "number"
      }, item.fieldType === "text" || item.fieldType === "number" ? {
        e: item.placeholder || "请输入",
        f: $data.formData[item.fieldName],
        g: common_vendor.o((e) => $options.handleInput(item.fieldName, e.detail.value, item.fieldType), item.id),
        h: item.fieldType === "number" ? "number" : "text"
      } : item.fieldType === "textarea" ? {
        j: item.placeholder || "请输入",
        k: $data.formData[item.fieldName],
        l: common_vendor.o((e) => $options.handleInput(item.fieldName, e.detail.value, item.fieldType), item.id)
      } : item.fieldType === "datetime" || item.fieldType === "date" ? {
        n: common_vendor.t($data.formData[item.fieldName] || item.placeholder || "请选择日期"),
        o: !$data.formData[item.fieldName] ? 1 : "",
        p: $data.formData[item.fieldName] || "",
        q: common_vendor.o((e) => $options.handleInput(item.fieldName, e.detail.value, item.fieldType), item.id)
      } : {
        r: item.placeholder || "请输入",
        s: $data.formData[item.fieldName],
        t: common_vendor.o((e) => $options.handleInput(item.fieldName, e.detail.value, item.fieldType), item.id)
      }, {
        i: item.fieldType === "textarea",
        m: item.fieldType === "datetime" || item.fieldType === "date",
        v: item.id,
        w: item.visible
      });
    })
  } : {}, {
    g: $data.fieldList.length === 0
  }, $data.fieldList.length === 0 ? {} : {}, {
    h: $data.fieldList.length > 0
  }, $data.fieldList.length > 0 ? common_vendor.e({
    i: $data.hasAgreed
  }, $data.hasAgreed ? {} : {}, {
    j: $data.hasAgreed ? 1 : "",
    k: common_vendor.o((...args) => $options.goToAgreement && $options.goToAgreement(...args), "ec"),
    l: common_vendor.o((...args) => $options.goToPrivacy && $options.goToPrivacy(...args), "e5"),
    m: common_vendor.o((...args) => $options.toggleAgreement && $options.toggleAgreement(...args), "4d")
  }) : {}, {
    n: !$options.canSubmit ? 1 : "",
    o: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args), "2f")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3746ec96"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/appointment/index.js.map
