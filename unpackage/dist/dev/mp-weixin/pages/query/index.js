"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        name: "",
        idCard: "",
        examNumber: "",
        captcha: ""
      },
      captchaUrl: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/captcha_placeholder.png",
      loading: false,
      showResult: false,
      resultTitle: "",
      resultContent: "",
      instructionList: [
        "请确保输入的信息与高考报名信息一致",
        "考生号为14位，可在准考证上找到",
        "查询结果以招生办公布为准，如有疑问请联系招办",
        "查询高峰期可能出现延迟，请耐心等待"
      ],
      faqList: [
        {
          question: "什么时候可以查询录取结果？",
          answer: "录取结果通常在各省录取批次结束后1-2个工作日内公布，具体时间请关注招生办公布的通知。",
          expanded: false
        },
        {
          question: "忘记考生号怎么办？",
          answer: "考生号可以在准考证、成绩通知单上找到，也可联系当地招生考试机构查询。",
          expanded: false
        },
        {
          question: '查询结果显示"未录取"是什么意思？',
          answer: "表示在当前批次未被我校录取，请关注后续补录或其他批次录取信息。",
          expanded: false
        },
        {
          question: "录取通知书什么时候发放？",
          answer: "录取通知书通常在录取结果公布后15个工作日内通过EMS邮寄，请注意查收。",
          expanded: false
        }
      ]
    };
  },
  computed: {
    canQuery() {
      return this.formData.name && this.formData.idCard && this.formData.examNumber && this.formData.captcha && !this.loading;
    }
  },
  onLoad() {
    this.refreshCaptcha();
  },
  methods: {
    // 刷新验证码
    refreshCaptcha() {
      const timestamp = (/* @__PURE__ */ new Date()).getTime();
      this.captchaUrl = `https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/captcha_placeholder.png&t=${timestamp}`;
    },
    // 处理查询
    handleQuery: utils_common.throttle(function() {
      if (!this.canQuery)
        return;
      this.loading = true;
      setTimeout(() => {
        this.loading = false;
        this.handleQueryResult({
          success: true,
          data: {
            status: "已录取",
            major: "计算机科学与技术",
            college: "计算机与通信工程学院",
            admissionNumber: "20250800123456",
            admissionDate: "2025-08-20"
          }
        });
      }, 1500);
    }, 1e3),
    // 处理查询结果
    handleQueryResult(res) {
      if (res.success) {
        const data = res.data;
        this.resultTitle = "查询结果";
        this.resultContent = `恭喜您！您已被我校${data.college}的${data.major}专业录取。

录取编号：${data.admissionNumber}
录取时间：${data.admissionDate}

请等待录取通知书的发放。`;
      } else {
        this.resultTitle = "查询结果";
        this.resultContent = "未查询到您的录取信息。可能原因：\n1. 信息输入有误\n2. 录取批次尚未公布\n3. 未被我校录取\n\n如有疑问请联系招生办公室。";
      }
      this.showResult = true;
    },
    // 重新查询
    handleRequery() {
      this.showResult = false;
      this.formData.captcha = "";
      this.refreshCaptcha();
    },
    // 切换常见问题
    toggleFaq(index) {
      this.faqList[index].expanded = !this.faqList[index].expanded;
    },
    // 拨打电话
    makePhoneCall() {
      common_vendor.index.makePhoneCall({
        phoneNumber: "07722680000"
      });
    },
    // 跳转到官网
    navigateToWebsite() {
      common_vendor.index.navigateTo({
        url: "/pages/webview/index?url=https://www.gxhuizhao.com"
      });
    }
  }
};
if (!Array) {
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  const _easycom_u_modal2 = common_vendor.resolveComponent("u-modal");
  (_easycom_u_icon2 + _easycom_u_modal2)();
}
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_u_modal = () => "../../uni_modules/uview-plus/components/u-modal/u-modal.js";
if (!Math) {
  (_easycom_u_icon + _easycom_u_modal)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.p({
      name: "search",
      size: "24",
      color: "#00618E"
    }),
    b: common_vendor.p({
      name: "account",
      size: "16",
      color: "#00618E"
    }),
    c: $data.formData.name,
    d: common_vendor.o(($event) => $data.formData.name = $event.detail.value, "94"),
    e: common_vendor.p({
      name: "idcard",
      size: "16",
      color: "#00618E"
    }),
    f: $data.formData.idCard,
    g: common_vendor.o(($event) => $data.formData.idCard = $event.detail.value, "b4"),
    h: common_vendor.p({
      name: "edit-pen",
      size: "16",
      color: "#00618E"
    }),
    i: $data.formData.examNumber,
    j: common_vendor.o(($event) => $data.formData.examNumber = $event.detail.value, "2e"),
    k: common_vendor.p({
      name: "shield",
      size: "16",
      color: "#00618E"
    }),
    l: $data.formData.captcha,
    m: common_vendor.o(($event) => $data.formData.captcha = $event.detail.value, "ff"),
    n: $data.captchaUrl,
    o: common_vendor.o((...args) => $options.refreshCaptcha && $options.refreshCaptcha(...args), "59"),
    p: $data.loading
  }, $data.loading ? {
    q: common_vendor.p({
      name: "loading",
      size: "16",
      color: "#ffffff"
    })
  } : {}, {
    r: !$options.canQuery ? 1 : "",
    s: !$options.canQuery,
    t: common_vendor.o((...args) => $options.handleQuery && $options.handleQuery(...args), "03"),
    v: common_vendor.p({
      name: "info-circle",
      size: "20",
      color: "#00618E"
    }),
    w: common_vendor.f($data.instructionList, (item, idx, i0) => {
      return {
        a: common_vendor.t(item),
        b: idx
      };
    }),
    x: $data.faqList.length > 0
  }, $data.faqList.length > 0 ? {
    y: common_vendor.p({
      name: "question-circle",
      size: "20",
      color: "#00618E"
    }),
    z: common_vendor.f($data.faqList, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(index + 1),
        b: common_vendor.t(item.question),
        c: "21264cba-8-" + i0,
        d: common_vendor.p({
          name: item.expanded ? "arrow-up" : "arrow-down",
          size: "16",
          color: "#00618E"
        }),
        e: item.expanded
      }, item.expanded ? {
        f: common_vendor.t(item.answer)
      } : {}, {
        g: index,
        h: common_vendor.o(($event) => $options.toggleFaq(index), index)
      });
    })
  } : {}, {
    A: common_vendor.p({
      name: "phone",
      size: "16",
      color: "#00618E"
    }),
    B: common_vendor.o((...args) => $options.makePhoneCall && $options.makePhoneCall(...args), "ad"),
    C: common_vendor.p({
      name: "map",
      size: "16",
      color: "#00618E"
    }),
    D: common_vendor.o((...args) => _ctx.navigateToContact && _ctx.navigateToContact(...args), "6b"),
    E: common_vendor.p({
      name: "link",
      size: "16",
      color: "#00618E"
    }),
    F: common_vendor.o((...args) => $options.navigateToWebsite && $options.navigateToWebsite(...args), "ee"),
    G: common_vendor.o(($event) => $data.showResult = false, "36"),
    H: common_vendor.o($options.handleRequery, "91"),
    I: common_vendor.o(($event) => $data.showResult = $event, "e7"),
    J: common_vendor.p({
      title: $data.resultTitle,
      content: $data.resultContent,
      ["show-cancel-button"]: true,
      ["confirm-text"]: "知道了",
      ["cancel-text"]: "重新查询",
      modelValue: $data.showResult
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-21264cba"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/query/index.js.map
