"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello",
      params: {
        param: "",
        redisKey: ""
      },
      data: {}
    };
  },
  onLoad(options) {
    let { documentId, redisKey } = options;
    this.params = {
      param: `documentId=${documentId}`,
      redisKey
    };
    this.getData(this.params);
  },
  methods: {
    async getData(params) {
      const rlt = await this.$http.post("/app-api/cms/ducoment/get_json_url", params);
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        if (res.openMode === 3) {
          common_vendor.wx$1.downloadFile({
            url: res.filePath,
            success: function(res2) {
              let filePath = res2.tempFilePath;
              common_vendor.wx$1.openDocument({
                filePath,
                showMenu: true,
                success: function(res3) {
                  common_vendor.index.__f__("log", "at pages/article/index.vue:51", "打开文档成功");
                }
              });
            },
            fail: (err) => {
            }
          });
        }
        this.data = res;
      }
    },
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 300)
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.data.title || ""),
    b: common_vendor.t($data.data.createTime),
    c: _ctx.$formatRichTextImage($data.data.content)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-fd1fc04a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/article/index.js.map
