"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 20,
      activeTabIndex: 0,
      tabList: [],
      // videoList 作为 tab 数据源
      currentVideoList: []
      // 当前选中 tab 的 children
    };
  },
  onLoad() {
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 20;
    this.fetchData();
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack({
        fail: () => {
          common_vendor.index.switchTab({ url: "/pages/index/index" });
        }
      });
    },
    async fetchData() {
      try {
        const rlt = await this.$http.get("/app-api/cms/home/get_json_url", {}, {
          header: { "tenant-id": 167 }
        });
        const jsonUrl = typeof rlt === "string" ? rlt : rlt.url;
        if (jsonUrl) {
          const res = await this.$http.get(jsonUrl, {}, {
            header: { "tenant-id": 167 }
          });
          common_vendor.index.__f__("log", "at pages/video/index.vue:101", "视频页面数据:", res);
          if (res.videoList && res.videoList.length > 0) {
            this.tabList = res.videoList;
            this.currentVideoList = res.videoList[0].children || [];
            common_vendor.index.__f__("log", "at pages/video/index.vue:108", "Tab 列表:", this.tabList.length, "当前视频数:", this.currentVideoList.length);
          }
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/video/index.vue:112", "加载失败:", err);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      }
    },
    switchTab(index) {
      this.activeTabIndex = index;
      this.currentVideoList = this.tabList[index].children || [];
    },
    handleVideoClick(video) {
      common_vendor.index.__f__("log", "at pages/video/index.vue:123", "点击视频对象:", JSON.stringify(video, null, 2));
      let videoUrl = "";
      if (video.content && video.content.includes("<video")) {
        const match = video.content.match(/src=["']([^"']+)["']/);
        if (match)
          videoUrl = match[1];
        common_vendor.index.__f__("log", "at pages/video/index.vue:131", "从 content 提取视频URL:", videoUrl);
      }
      if (!videoUrl) {
        videoUrl = video.videoUrl || video.cdnUrl || video.filePath || video.url || "";
        common_vendor.index.__f__("log", "at pages/video/index.vue:137", "从字段提取视频URL:", videoUrl);
      }
      common_vendor.index.__f__("log", "at pages/video/index.vue:141", "最终视频URL:", videoUrl);
      if (videoUrl) {
        common_vendor.index.navigateTo({
          url: `/pages/video/player?url=${encodeURIComponent(videoUrl)}&title=${encodeURIComponent(video.title || "视频播放")}`
        });
      } else {
        common_vendor.index.__f__("error", "at pages/video/index.vue:148", "视频地址无效，视频对象:", video);
        common_vendor.index.showToast({ title: "视频地址无效", icon: "none" });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0$1,
    c: common_vendor.o((...args) => $options.goBack && $options.goBack(...args), "f7"),
    d: $data.tabList.length > 0
  }, $data.tabList.length > 0 ? {
    e: common_vendor.f($data.tabList, (tab, index, i0) => {
      return {
        a: common_vendor.t(tab.title),
        b: index,
        c: $data.activeTabIndex === index ? 1 : "",
        d: common_vendor.o(($event) => $options.switchTab(index), index)
      };
    })
  } : {}, {
    f: $data.currentVideoList.length > 0
  }, $data.currentVideoList.length > 0 ? {
    g: common_vendor.f($data.currentVideoList, (video, index, i0) => {
      return {
        a: video.imageUrl || "/static/image/default-video.png",
        b: common_vendor.t(video.title),
        c: index,
        d: index === 0 ? 1 : "",
        e: common_vendor.o(($event) => $options.handleVideoClick(video), index)
      };
    }),
    h: common_assets._imports_1$5,
    i: common_assets._imports_2$4
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2b676d09"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/video/index.js.map
