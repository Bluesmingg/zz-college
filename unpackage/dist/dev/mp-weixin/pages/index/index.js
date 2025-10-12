"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const swiperBox = () => "../../wxcomponents/swiperBox/index.js";
const tabbar = () => "../../wxcomponents/tabBars/index.js";
const _sfc_main = {
  // 注册组件
  components: {
    tabbar,
    swiperBox
  },
  data() {
    return {
      showImage: false,
      currentPre: 0,
      columns: [[], []],
      imageListData: [],
      jsonData: {},
      title: "Hello",
      baseList: [
        {
          name: "photo",
          title: "学校概况",
          img: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-home_1753090428473.png",
          url: "/pages/school/info"
        },
        {
          name: "lock",
          title: "专业介绍",
          img: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-major_1753090434833.png",
          url: "/pages/majorsInfo/list"
        },
        {
          name: "star",
          title: "联系方式",
          img: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-contant_1753090399212.png",
          url: "/pages/contact/detail"
        },
        {
          name: "photo",
          title: "招生动态",
          img: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-status_1753090444682.png",
          url: "/pages/admission/index"
        },
        {
          name: "lock",
          title: "招生计划",
          img: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-plan_1753090439552.png",
          url: "/pages/plan/index"
        },
        {
          name: "star",
          title: "历年分数",
          img: "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-history_1753090420896.png",
          url: "/pages/history/index"
        }
      ],
      show: false,
      articleList: [],
      imageList: [],
      currentTabsIndex: 0,
      homeData: {},
      imgHeights: [],
      // 存储每张图片的高度（px）
      swiperHeight: 0,
      // 当前 swiper 容器的高度
      currentIndex: 0,
      // 当前轮播索引,
      // 当前播放的视频索引
      currentPlayingIndex: -1,
      currentPlayingIndexOther: -1,
      // 存储所有视频的上下文对象
      videoContexts: {},
      iii: ""
    };
  },
  async onLoad() {
    this.swiperHeight = 300;
    let params = {};
    const rlt = await this.$http.get("/app-api/cms/home/get_json_url", params);
    if (rlt) {
      const res = await this.$http.get(rlt, {});
      if (res) {
        this.show = true;
        this.jsonData = res;
        this.articleList = res.articleList.length > 0 && res.articleList[this.currentTabsIndex] ? res.articleList[this.currentTabsIndex].children : [];
        common_vendor.index.setStorageSync("ARTICLE_LIST", res.articleList);
        this.distributeImages();
      }
    }
  },
  methods: {
    close() {
      this.showImage = false;
    },
    openPreviewImage(url, index, data) {
      this.imageListData = data;
      this.currentPre = index;
      this.showImage = true;
    },
    groupArrayByTwoWithReduce(arr) {
      return arr.reduce((acc, item, index) => {
        const groupIndex = Math.floor(index / 2);
        if (!acc[groupIndex]) {
          acc[groupIndex] = [];
        }
        acc[groupIndex].push(item);
        return acc;
      }, []);
    },
    distributeImages() {
      this.jsonData.collegeList.forEach((img, index) => {
        const colIndex = index % 2;
        this.columns[colIndex].push(img);
      });
    },
    previewImage(url, data) {
      common_vendor.index.previewImage({
        urls: data.map((item) => item.imageUrl),
        current: url
      });
    },
    // 处理视频播放事件
    handlePlay(index, cur) {
      Object.keys(this.videoContexts).forEach((item, index2) => {
        if (item != cur) {
          this.videoContexts[item].pause();
        }
      });
    },
    // 处理视频暂停事件
    handlePause(index, cur) {
    },
    onHandlePlay(videoId, index) {
      this.videoContexts[videoId] = common_vendor.index.createVideoContext(videoId, this);
    },
    noticeChange(e) {
      let obj = this.jsonData.articleTop5[e];
      common_vendor.index.navigateTo({
        url: "/pages/article/index?" + obj.param + "&redisKey=" + obj.redisKey
      });
    },
    tabChange(e) {
      let { children } = e;
      this.articleList = children;
    },
    // 图片加载完成后计算高度
    onImageLoaded(e, index) {
      const { width: imgWidth, height: imgHeight } = e.detail;
      const { windowWidth } = common_vendor.index.getSystemInfoSync();
      const scale = imgHeight / imgWidth;
      const realHeight = windowWidth * scale;
      this.imgHeights[index] = realHeight;
      if (index === this.currentIndex) {
        this.swiperHeight = realHeight;
      }
    },
    // 轮播切换时更新高度
    handleSwiperChange(e) {
      this.currentIndex = e.detail.current;
      this.swiperHeight = this.imgHeights[this.currentIndex] || 300;
    },
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 1e3),
    handleToPage(url) {
      common_vendor.index.navigateTo({
        url,
        fail: (err) => {
          common_vendor.index.__f__("log", "at pages/index/index.vue:450", err);
          common_vendor.index.switchTab({
            url
          });
          if (err.errMsg == "navigateTo:fail can not navigateTo a tabbar page")
            ;
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_up_grid_item2 = common_vendor.resolveComponent("up-grid-item");
  const _easycom_up_grid2 = common_vendor.resolveComponent("up-grid");
  const _easycom_u_notice_bar2 = common_vendor.resolveComponent("u-notice-bar");
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  const _easycom_u_tabs2 = common_vendor.resolveComponent("u-tabs");
  const _easycom_u_empty2 = common_vendor.resolveComponent("u-empty");
  const _component_tabbar = common_vendor.resolveComponent("tabbar");
  const _component_swiperBox = common_vendor.resolveComponent("swiperBox");
  (_easycom_up_grid_item2 + _easycom_up_grid2 + _easycom_u_notice_bar2 + _easycom_u_icon2 + _easycom_u_tabs2 + _easycom_u_empty2 + _component_tabbar + _component_swiperBox)();
}
const _easycom_up_grid_item = () => "../../uni_modules/uview-plus/components/u-grid-item/u-grid-item.js";
const _easycom_up_grid = () => "../../uni_modules/uview-plus/components/u-grid/u-grid.js";
const _easycom_u_notice_bar = () => "../../uni_modules/uview-plus/components/u-notice-bar/u-notice-bar.js";
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_u_tabs = () => "../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
const _easycom_u_empty = () => "../../uni_modules/uview-plus/components/u-empty/u-empty.js";
if (!Math) {
  (_easycom_up_grid_item + _easycom_up_grid + _easycom_u_notice_bar + _easycom_u_icon + _easycom_u_tabs + _easycom_u_empty)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.iii
  }, $data.iii ? {
    b: common_vendor.t($data.iii)
  } : {}, {
    c: $data.show
  }, $data.show ? common_vendor.e({
    d: $data.jsonData.barnerList.length
  }, $data.jsonData.barnerList.length ? {
    e: common_vendor.f($data.jsonData.barnerList, (item, index, i0) => {
      return {
        a: item.cdnUrl || "https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-banner_1753082773147.png",
        b: common_vendor.o(($event) => $options.onImageLoaded($event, index), index),
        c: $data.imgHeights[index] + "px",
        d: index
      };
    }),
    f: $data.swiperHeight,
    g: common_vendor.o((...args) => $options.handleSwiperChange && $options.handleSwiperChange(...args)),
    h: $data.swiperHeight + "px"
  } : {
    i: $data.imgHeights[_ctx.index] + "px"
  }, {
    j: common_vendor.f($data.baseList, (baseListItem, baseListIndex, i0) => {
      return {
        a: baseListItem.img,
        b: common_vendor.t(baseListItem.title),
        c: baseListIndex,
        d: common_vendor.o(($event) => $options.handleToPage(baseListItem.url), baseListIndex),
        e: "1cf27b2a-1-" + i0 + ",1cf27b2a-0"
      };
    }),
    k: common_vendor.p({
      border: true
    }),
    l: $data.jsonData.articleTop5.length
  }, $data.jsonData.articleTop5.length ? {
    m: common_vendor.o($options.noticeChange),
    n: common_vendor.p({
      text: $data.jsonData.articleTop5,
      bgColor: "#ffffff",
      color: "#333333",
      mode: "link",
      direction: "column"
    })
  } : {}, {
    o: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    p: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/majorsInfo/list")),
    q: common_vendor.f($data.jsonData.collegeList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.o(($event) => $options.handleToPage("/pages/majors/indexDetail?" + item.param), index),
        c: common_vendor.f(item.children, (itemChild, indexChild, i1) => {
          return {
            a: common_vendor.t(itemChild.title),
            b: "1cf27b2a-4-" + i0 + "-" + i1,
            c: indexChild,
            d: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/majorsInfo/index"), indexChild)
          };
        }),
        d: index
      };
    }),
    r: _ctx.$vw(176),
    s: common_vendor.p({
      name: "arrow-right",
      size: "14",
      color: "#E19559"
    }),
    t: common_vendor.f($options.groupArrayByTwoWithReduce($data.jsonData.collegeList), (col, index, i0) => {
      return {
        a: common_vendor.f(col, (item, index2, i1) => {
          return {
            a: common_vendor.t(item.title),
            b: common_vendor.o(($event) => $options.handleToPage("/pages/majors/indexDetail?" + item.param), index2),
            c: common_vendor.f(item.children, (itemChild, indexChild, i2) => {
              return {
                a: common_vendor.t(itemChild.title),
                b: "1cf27b2a-5-" + i0 + "-" + i1 + "-" + i2,
                c: indexChild,
                d: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/majorsInfo/index?" + itemChild.param), indexChild)
              };
            }),
            d: index2
          };
        }),
        b: index
      };
    }),
    v: _ctx.$vw(176),
    w: common_vendor.p({
      name: "arrow-right",
      size: "14",
      color: "#E19559"
    }),
    x: $data.jsonData.videoList[0]
  }, $data.jsonData.videoList[0] ? common_vendor.e({
    y: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    z: common_vendor.o(($event) => $options.handleToPage("/pages/video/index?" + $data.jsonData.videoList[0].param + "&title=学校宣传片")),
    A: $data.jsonData.videoList[0] && $data.jsonData.videoList[0].children
  }, $data.jsonData.videoList[0] && $data.jsonData.videoList[0].children ? {
    B: common_vendor.f($data.jsonData.videoList[0].children, (item, index, i0) => {
      return common_vendor.e({
        a: !item.isPlay
      }, !item.isPlay ? {
        b: item.imageUrl,
        c: "1cf27b2a-7-" + i0,
        d: common_vendor.p({
          name: "play-right-fill",
          size: _ctx.$vw(18),
          color: "#ffffff"
        }),
        e: common_vendor.o(($event) => ($options.onHandlePlay(item.param, index), item.isPlay = true), index)
      } : {
        f: item.videoUrl,
        g: common_vendor.o((...args) => _ctx.onVideoEnded && _ctx.onVideoEnded(...args), index),
        h: item.param,
        i: common_vendor.o(($event) => $options.handlePlay(index, item.param), index),
        j: common_vendor.o(($event) => $options.handlePause(index, item.param), index)
      }, {
        k: index
      });
    }),
    C: _ctx.$vw(12)
  } : {}) : {}, {
    D: $data.jsonData.videoList[1]
  }, $data.jsonData.videoList[1] ? common_vendor.e({
    E: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    F: common_vendor.o(($event) => $options.handleToPage("/pages/video/index?" + $data.jsonData.videoList[1].param + "&title=走进专业")),
    G: $data.jsonData.videoList && $data.jsonData.videoList.length > 1
  }, $data.jsonData.videoList && $data.jsonData.videoList.length > 1 ? {
    H: common_vendor.f($data.jsonData.videoList[1].children, (item, index, i0) => {
      return common_vendor.e({
        a: !item.isPlay
      }, !item.isPlay ? {
        b: item.imageUrl || "https://tengxun-cos.gxhuizhao.com/system/college/20250819/17016596742784_1755612746764.jpeg",
        c: "1cf27b2a-9-" + i0,
        d: common_vendor.p({
          name: "play-right-fill",
          size: _ctx.$vw(18),
          color: "#ffffff"
        }),
        e: common_vendor.o(($event) => ($options.onHandlePlay(item.param, index), item.isPlay = true), index)
      } : {
        f: item.videoUrl,
        g: common_vendor.o((...args) => _ctx.onVideoEnded && _ctx.onVideoEnded(...args), index),
        h: item.param,
        i: common_vendor.o(($event) => $options.handlePlay(index, item.param), index),
        j: common_vendor.o(($event) => $options.handlePause(index, item.param), index)
      }, {
        k: index
      });
    })
  } : {}) : {}, {
    I: $data.jsonData.imageList.length
  }, $data.jsonData.imageList.length ? {
    J: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    K: common_vendor.o(($event) => $options.handleToPage("/pages/landscape/test")),
    L: common_vendor.f($data.jsonData.imageList, (itemChild, indexChild, i0) => {
      return {
        a: indexChild,
        b: common_vendor.o(($event) => $options.openPreviewImage(itemChild.imageUrl, indexChild, $data.jsonData.imageList), indexChild),
        c: itemChild.imageUrl,
        d: common_vendor.t(itemChild.title)
      };
    })
  } : {}, {
    M: $data.jsonData.articleList.length
  }, $data.jsonData.articleList.length ? common_vendor.e({
    N: common_vendor.o($options.tabChange),
    O: common_vendor.p({
      list: $data.jsonData.articleList,
      keyName: "title",
      lineColor: "#ffffff",
      lineWidth: "0",
      activeStyle: {
        color: "#303133",
        fontWeight: "bold",
        transform: "scale(1.05)"
      },
      inactiveStyle: {
        color: "#606266",
        transform: "scale(1)",
        padding: "8px 12px"
      },
      itemStyle: "padding-left: 12px; padding-right: 12px;'",
      current: $data.currentTabsIndex,
      imgUrlKeyName: "imageUrl"
    }),
    P: common_vendor.f($data.articleList, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.title),
        b: common_vendor.t(item.createTime),
        c: item.imageUrl
      }, item.imageUrl ? {
        d: item.imageUrl
      } : {}, {
        e: index,
        f: common_vendor.o(($event) => _ctx.$articleDetail(item), index)
      });
    }),
    Q: $data.articleList.length === 0
  }, $data.articleList.length === 0 ? {
    R: common_vendor.p({
      mode: "list"
    })
  } : {}, {
    S: $data.articleList.length > 0
  }, $data.articleList.length > 0 ? {
    T: common_vendor.p({
      name: "arrow-right",
      size: "12",
      color: "#ffffff"
    }),
    U: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/admission/index"))
  } : {}) : {}, {
    V: _ctx.$vw(96)
  }) : {}, {
    W: common_vendor.p({
      value: 0
    }),
    X: common_vendor.o($options.close),
    Y: common_vendor.p({
      show: $data.showImage,
      images: $data.imageListData,
      field: "imageUrl",
      current: $data.currentPre
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
