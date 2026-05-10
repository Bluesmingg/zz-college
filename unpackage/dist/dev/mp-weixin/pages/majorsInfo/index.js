"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      title: "Hello",
      param: "",
      data: {},
      list5: [{
        name: "专业介绍"
      }, {
        name: "视频介绍"
      }],
      current: 0
    };
  },
  onLoad(options) {
    this.param = options.documentId;
    this.getData();
  },
  methods: {
    changeTabs({ index }) {
      this.$set(this, "current", index);
    },
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 300),
    async getData() {
      const rlt = await this.$http.post("/app-api/cms/ducoment/get_json_url", { param: "documentId=" + this.param });
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        common_vendor.index.__f__("log", "at pages/majorsInfo/index.vue:87", res);
        this.data = res;
      }
    },
    checkFileType(url) {
      const videoExtensions = ["mp4", "mov", "mkv", "webm"];
      const imageExtensions = ["jpg", "jpeg", "png", "gif", "bmp", "svg"];
      const extension = url.split(".").pop().toLowerCase();
      if (videoExtensions.includes(extension)) {
        return 1;
      } else if (imageExtensions.includes(extension)) {
        return 2;
      } else {
        return 0;
      }
    }
  },
  // 自定义分享内容
  onShareAppMessage(res) {
  },
  // 若需要支持分享到朋友圈（微信小程序 2.11.3+）
  onShareTimeline() {
  }
};
if (!Array) {
  const _easycom_u_tabs2 = common_vendor.resolveComponent("u-tabs");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  (_easycom_u_tabs2 + _easycom_u_sticky2)();
}
const _easycom_u_tabs = () => "../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
if (!Math) {
  (_easycom_u_tabs + _easycom_u_sticky)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.data.title),
    b: common_vendor.t($data.data.createTime),
    c: common_vendor.o($options.changeTabs, "36"),
    d: common_vendor.p({
      list: $data.list5,
      lineColor: "#ffffff",
      lineWidth: "0",
      activeStyle: {
        color: "#303133",
        background: "#ffffff",
        fontWeight: "bold",
        transform: "scale(1.05)"
      },
      inactiveStyle: {
        color: "#606266",
        transform: "scale(1)",
        padding: "8px 12px"
      },
      itemStyle: "padding-left: 4px; padding-right: 4px;'"
    }),
    e: common_vendor.p({
      bgColor: "#F0F3F5"
    }),
    f: common_vendor.t($data.current),
    g: $data.current == 0
  }, $data.current == 0 ? {
    h: _ctx.$formatRichTextImage($data.data.content)
  } : common_vendor.e({
    i: $options.checkFileType($data.data.videoUrl) == 2
  }, $options.checkFileType($data.data.videoUrl) == 2 ? {
    j: $data.data.videoUrl
  } : {}, {
    k: $options.checkFileType($data.data.videoUrl) == 1
  }, $options.checkFileType($data.data.videoUrl) == 1 ? {
    l: $data.data.videoUrl,
    m: common_vendor.o((...args) => _ctx.onVideoEnded && _ctx.onVideoEnded(...args), "42"),
    n: common_vendor.o(($event) => _ctx.handlePlay(_ctx.index), "f2"),
    o: common_vendor.o(($event) => _ctx.handlePause(_ctx.index), "26")
  } : {}, {
    p: !$data.data.videoUrl
  }, !$data.data.videoUrl ? {} : {}), {
    q: $data.data.title
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9b73ff37"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/majorsInfo/index.js.map
