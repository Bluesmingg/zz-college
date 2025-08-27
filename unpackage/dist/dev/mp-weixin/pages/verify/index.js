"use strict";
const common_vendor = require("../../common/vendor.js");
const verify = require("../../wxcomponents/verify_mpsdk/main");
const _sfc_main = {
  data() {
    return {
      showLogin: false,
      userInfo: {
        name: "",
        idCard: ""
      },
      rules: {
        "name": {
          type: "string",
          required: true,
          message: "请填写姓名",
          trigger: ["blur", "change"]
        },
        "idCard": [
          {
            type: "string",
            required: true,
            message: "请选择男或女",
            trigger: ["blur", "change"]
          }
          // {
          // 	// 自定义验证函数，见上说明
          // 	validator: this.validateIdCard,
          // 	message: '身份证号格式不正确',
          // 	// 触发器可以同时用blur和change
          // 	trigger: ['change','blur'],
          // }
        ]
      }
    };
  },
  async onLoad() {
    verify.init();
    let params = {
      tenantId: 1,
      studentName: "韦鹏",
      idCard: "452231198903135019",
      redirectUrl: "/pages/verify/index"
    };
    await this.$http.post("/app-api/face_verify/get-biz-token", params);
  },
  methods: {
    confirm() {
      this.$refs.uForm.validate().then(async (res) => {
        common_vendor.index.showToast("校验通过");
        try {
          let r = await this.$http.post("/app-api/cms/auth/studentLogin", this.userInfo);
        } catch (err) {
          common_vendor.index.__f__("log", "at pages/verify/index.vue:98", "错误", err);
        }
      }).catch((errors) => {
        common_vendor.index.showToast({
          title: "校验失败",
          icon: "none"
        });
      });
    },
    renshenHeyan() {
      common_vendor.index.startVerify({
        data: {
          token: "",
          // 必要参数，BizToken
          startPath: "/pages/verify/index"
          // 必要参数，配置了verify核身组件的页面地址
        },
        success: (res) => {
        },
        fail: (err) => {
        }
      });
    },
    // 身份证号码验证方法
    validateIdCard(rule, value, callback) {
      const idCardReg = /(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
      if (!idCardReg.test(value)) {
        callback(new Error("身份证号码格式不正确"));
        return;
      }
      const factor = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
      const parity = ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"];
      let sum = 0;
      for (let i = 0; i < 17; i++) {
        sum += parseInt(value[i]) * factor[i];
      }
      const lastChar = value[17].toUpperCase();
      if (parity[sum % 11] !== lastChar) {
        callback(new Error("身份证号码校验位错误"));
        return;
      }
      callback();
    }
  }
};
if (!Array) {
  const _easycom_u_button2 = common_vendor.resolveComponent("u-button");
  const _easycom_u__input2 = common_vendor.resolveComponent("u--input");
  const _easycom_u_form_item2 = common_vendor.resolveComponent("u-form-item");
  const _easycom_u__form2 = common_vendor.resolveComponent("u--form");
  const _easycom_u_modal2 = common_vendor.resolveComponent("u-modal");
  (_easycom_u_button2 + _easycom_u__input2 + _easycom_u_form_item2 + _easycom_u__form2 + _easycom_u_modal2)();
}
const _easycom_u_button = () => "../../uni_modules/uview-plus/components/u-button/u-button.js";
const _easycom_u__input = () => "../../uni_modules/uview-plus/components/u--input/u--input.js";
const _easycom_u_form_item = () => "../../uni_modules/uview-plus/components/u-form-item/u-form-item.js";
const _easycom_u__form = () => "../../uni_modules/uview-plus/components/u--form/u--form.js";
const _easycom_u_modal = () => "../../uni_modules/uview-plus/components/u-modal/u-modal.js";
if (!Math) {
  (_easycom_u_button + _easycom_u__input + _easycom_u_form_item + _easycom_u__form + _easycom_u_modal)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $data.showLogin = true),
    b: common_vendor.p({
      text: "人身核验"
    }),
    c: common_vendor.o(($event) => $data.userInfo.name = $event),
    d: common_vendor.p({
      border: "none",
      modelValue: $data.userInfo.name
    }),
    e: common_vendor.sr("item1", "0e909c68-3,0e909c68-2"),
    f: common_vendor.p({
      label: "姓名",
      prop: "name",
      borderBottom: true
    }),
    g: common_vendor.o(($event) => $data.userInfo.idCard = $event),
    h: common_vendor.p({
      border: "none",
      modelValue: $data.userInfo.idCard
    }),
    i: common_vendor.sr("item1", "0e909c68-5,0e909c68-2"),
    j: common_vendor.p({
      label: "身份证号",
      prop: "idCard",
      borderBottom: true
    }),
    k: common_vendor.sr("uForm", "0e909c68-2,0e909c68-1"),
    l: common_vendor.p({
      labelPosition: "left",
      model: $data.userInfo,
      rules: $data.rules,
      labelWidth: "200rpx"
    }),
    m: common_vendor.o($options.confirm),
    n: common_vendor.p({
      show: $data.showLogin,
      title: "用户信息",
      width: "700rpx"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/verify/index.js.map
