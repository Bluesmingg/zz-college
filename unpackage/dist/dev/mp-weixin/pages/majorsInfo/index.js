"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello",
      param: "",
      data: {}
    };
  },
  onLoad(options) {
    this.param = options.documentId;
    this.getData();
  },
  methods: {
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 300),
    async getData() {
      const rlt = await this.$http.post("/app-api/cms/ducoment/get_json_url", { param: "documentId=" + this.param });
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        common_vendor.index.__f__("log", "at pages/majorsInfo/index.vue:34", res);
        this.data = res;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.data.title),
    b: common_vendor.t($data.data.createTime),
    c: _ctx.$formatRichTextImage($data.data.content),
    d: $data.data.title
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9b73ff37"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/majorsInfo/index.js.map
