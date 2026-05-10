"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      // 录取信息
      admissionInfo: {
        studentName: "",
        studentId: "",
        enrollmentType: "",
        major: ""
      }
    };
  },
  onLoad(options) {
    if (options.studentName)
      this.admissionInfo.studentName = decodeURIComponent(options.studentName);
    if (options.studentId)
      this.admissionInfo.studentId = decodeURIComponent(options.studentId);
    if (options.enrollmentType)
      this.admissionInfo.enrollmentType = decodeURIComponent(options.enrollmentType);
    if (options.major)
      this.admissionInfo.major = decodeURIComponent(options.major);
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.admissionInfo.studentName),
    b: common_vendor.t($data.admissionInfo.studentId),
    c: common_vendor.t($data.admissionInfo.enrollmentType),
    d: common_vendor.t($data.admissionInfo.major)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6317cc91"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/admission-result/index.js.map
