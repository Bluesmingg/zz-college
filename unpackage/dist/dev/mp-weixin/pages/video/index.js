"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const _sfc_main = {
  data() {
    return {
      options: {},
      dataList: [],
      // 当前播放的视频索引
      currentPlayingIndex: -1,
      // 存储所有视频的上下文对象
      videoContexts: {}
    };
  },
  onLoad(options) {
    this.options = options;
    common_vendor.index.setNavigationBarTitle({
      title: options.title || "加载中"
    });
    this.getData();
  },
  methods: {
    // 处理视频播放事件
    handlePlay(index) {
      if (this.currentPlayingIndex !== -1 && this.currentPlayingIndex !== index) {
        const prevVideoId = this.dataList.children[this.currentPlayingIndex].param;
        this.videoContexts[prevVideoId].pause();
      }
      this.currentPlayingIndex = index;
    },
    // 处理视频暂停事件
    handlePause(index) {
      if (this.currentPlayingIndex === index) {
        this.currentPlayingIndex = -1;
      }
    },
    onHandlePlay(videoId, index) {
      this.videoContexts[videoId] = common_vendor.index.createVideoContext(videoId, this);
    },
    async getData() {
      const rlt = await this.$http.post("/app-api/cms/categoryDetail/getJsonUrl", { param: `categoryType=${this.options.categoryType}&categoryId=${this.options.categoryId}` });
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        this.dataList = res;
      }
    },
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 1e3)
  }
};
if (!Array) {
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  _easycom_u_icon2();
}
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_u_icon();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.dataList.children, (item, index, i0) => {
      return common_vendor.e({
        a: !item.isPlay
      }, !item.isPlay ? {
        b: item.imageUrl || "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/system/college/20250819/17016596742784_1755612746764.jpeg",
        c: "2147895e-0-" + i0,
        d: common_vendor.p({
          name: "play-right-fill",
          size: _ctx.$vw(18),
          color: "#ffffff"
        }),
        e: common_vendor.o(($event) => ($options.onHandlePlay(item.param, index), item.isPlay = true))
      } : {
        f: item.videoUrl,
        g: common_vendor.o((...args) => _ctx.onVideoEnded && _ctx.onVideoEnded(...args)),
        h: item.param,
        i: common_vendor.o(($event) => $options.handlePlay(index)),
        j: common_vendor.o(($event) => $options.handlePause(index))
      }, {
        k: common_vendor.t(item.title)
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/video/index.js.map
