"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      detail: ""
    };
  },
  onLoad() {
    this.getData();
  },
  methods: {
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 300),
    async getData() {
      try {
        const res = await this.$http.get("/app-api/cms/introduction/getJsonUrl", { tenantId: 1 });
        if (res) {
          const rlt = await this.$http.get(res, {});
          if (rlt) {
            this.detail = rlt.content || "";
          }
        }
      } catch (err) {
        common_vendor.index.__f__("log", "at pages/school/info.vue:33", `函数error:`, err);
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: _ctx.$formatRichTextImage($data.detail)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-61667359"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/school/info.js.map
