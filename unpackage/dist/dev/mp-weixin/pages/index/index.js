"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: 0,
      // 状态栏高度
      homeData: null,
      // 首页接口数据
      quickNavList: [
        { title: "校园概览", url: "/pages/school/info", icon: "/static/image/home/campus-overview.png" },
        { title: "招生计划", url: "/pages/plan/index", icon: "/static/image/home/admission-plan.png" },
        { title: "历年分数", url: "/pages/history/index", icon: "/static/image/home/historical-scores.png" },
        { title: "招生简章", url: "/pages/brochure/detail", icon: "/static/image/home/admission-brochure.png" },
        { title: "招生章程", url: "/pages/admission/index", icon: "/static/image/home/admission-regulations.png" }
      ],
      gridNavList: [
        { chars: ["录取", "查询"], url: "/pages/admission-query/index", isTab: true },
        { chars: ["智能", "答疑"], url: "/pages/QA/index" },
        { chars: ["来校", "预约"], url: "/pages/appointment/index" },
        { chars: ["全景", "校园"], url: "/pages/panorama/index", disabled: true }
      ],
      // 南院人物 - 对应 personList[0].children
      peopleList: [],
      newsTabActive: "school",
      // 学校动态 - 对应 articleTop5
      schoolNewsList: [],
      // 招生动态 - 对应 articleList 第一个栏目
      admissionNewsList: [],
      // 魅力南院 - 对应 imageList
      charmList: [],
      // 专业视频 - 对应 videoList
      videoList: [],
      // 弹窗状态
      showImagePopup: false,
      currentImage: {},
      currentImageIndex: 0,
      showVideoPopup: false,
      currentVideo: {},
      currentVideoIndex: 0,
      currentVideoList: [],
      // 院系专业 - 对应 collegeList
      collegeList: [],
      // Loading 计数器，避免多个请求重复弹窗
      loadingCount: 0
    };
  },
  methods: {
    // 显示 loading（带计数器，避免重复弹窗）
    showLoading(title = "加载中...") {
      this.loadingCount++;
      if (this.loadingCount === 1) {
        common_vendor.index.showLoading({ title, mask: true });
      }
    },
    // 隐藏 loading（计数器归零时才真正关闭）
    hideLoading() {
      this.loadingCount = Math.max(0, this.loadingCount - 1);
      if (this.loadingCount === 0) {
        common_vendor.index.hideLoading();
      }
    },
    // 检查智能答疑是否已开放
    isQAOpen() {
      const openTime = (/* @__PURE__ */ new Date("2026-05-11T20:00:00+08:00")).getTime();
      const now = Date.now();
      return now >= openTime;
    },
    goToPage(url, isTab = false, disabled = false) {
      this.hideLoading();
      if (url === "/pages/QA/index" && !this.isQAOpen()) {
        common_vendor.index.showToast({
          title: "暂未开放",
          icon: "none",
          duration: 1500
        });
        return;
      }
      if (disabled) {
        common_vendor.index.showToast({
          title: "功能暂未开放",
          icon: "none",
          duration: 1500
        });
        return;
      }
      common_vendor.index.showToast({
        title: "跳转中...",
        icon: "none"
      });
      setTimeout(() => {
        if (isTab) {
          common_vendor.index.switchTab({
            url
          });
        } else {
          common_vendor.index.navigateTo({
            url,
            fail: () => {
              common_vendor.index.switchTab({
                url
              });
            }
          });
        }
      }, 300);
    },
    getGridImage(index) {
      const images = [
        {
          src: "https://cdn.gxhuizhao.com/20260414/094d8b89-5c65-4439-b13e-d6c005ba0e92_1776160170053.png",
          // 录取查询
          width: 152,
          // 76px * 2 = 152rpx
          height: 126
          // 63px * 2 = 126rpx
        },
        {
          src: "https://cdn.gxhuizhao.com/20260414/38c1f0bb-c968-476e-99bc-1d543093a320_1776160266566.png",
          // 智能答疑
          width: 102,
          // 51px * 2 = 102rpx
          height: 128
          // 64px * 2 = 128rpx
        },
        {
          src: "https://cdn.gxhuizhao.com/20260414/43d96618-bc95-4eb2-b012-830515d2ccdc_1776160149434.png",
          // 来校预约
          width: 128,
          // 64px * 2 = 128rpx
          height: 124
          // 62px * 2 = 124rpx
        },
        {
          src: "https://cdn.gxhuizhao.com/20260414/5b8f094c-5be4-41ee-95e7-535c02805b0c_1776160233623.png",
          // 全景校园
          width: 130,
          // 65px * 2 = 130rpx
          height: 124
          // 62px * 2 = 124rpx
        }
      ];
      const img = images[index];
      if (!img)
        return { src: "", style: {} };
      return {
        src: img.src,
        style: {
          width: img.width + "rpx",
          height: img.height + "rpx"
        }
      };
    },
    openVideo(item) {
      let videoList = [];
      let videoItem = item;
      if (item.children && item.children.length > 0) {
        videoList = item.children.map((child) => ({
          ...child,
          videoUrl: child.cdnUrl || child.filePath || child.videoUrl || ""
        }));
        videoItem = videoList[0];
      } else {
        videoList = [{
          ...item,
          videoUrl: item.cdnUrl || item.filePath || item.videoUrl || ""
        }];
      }
      this.currentVideoList = videoList;
      this.currentVideoIndex = 0;
      this.currentVideo = videoItem;
      this.showVideoPopup = true;
    },
    onVideoChange(e) {
      this.currentVideoIndex = e.detail.current;
      this.currentVideo = this.currentVideoList[this.currentVideoIndex];
    },
    closeVideoPopup() {
      this.showVideoPopup = false;
      this.currentVideo = {};
      this.currentVideoIndex = 0;
      this.currentVideoList = [];
    },
    goToVideoList() {
      common_vendor.index.navigateTo({
        url: "/pages/video/index"
      });
    },
    goToMajorList() {
      common_vendor.index.navigateTo({
        url: "/pages/major/index"
      });
    },
    goToCollegeDetail(college) {
      common_vendor.index.__f__("log", "at pages/index/index.vue:453", "点击学院卡片:", college);
      const title = college.title || "";
      const children = college.children || [];
      const param = college.param || "";
      common_vendor.index.__f__("log", "at pages/index/index.vue:457", "传递的标题:", title, "专业列表:", children, "学院param:", param);
      common_vendor.index.navigateTo({
        url: `/pages/college/detail?title=${encodeURIComponent(title)}&children=${encodeURIComponent(JSON.stringify(children))}&param=${encodeURIComponent(param)}`
      });
    },
    goToMajorDetail(major, college) {
      common_vendor.index.__f__("log", "at pages/index/index.vue:463", "点击专业:", major, "所属学院:", college);
      const title = major.title || "";
      const collegeTitle = college.title || "";
      const param = major.param || "";
      common_vendor.index.navigateTo({
        url: `/pages/college/major-detail?title=${encodeURIComponent(title)}&college=${encodeURIComponent(collegeTitle)}&param=${encodeURIComponent(param)}`
      });
    },
    goToCharmList() {
      common_vendor.index.navigateTo({
        url: "/pages/charm/index"
      });
    },
    switchNewsTab(tab) {
      this.newsTabActive = tab;
    },
    async goToNewsDetail(item) {
      common_vendor.index.__f__("log", "at pages/index/index.vue:481", "点击文章:", item);
      if (item.param) {
        this.showLoading("加载中...");
        try {
          const res = await this.$http.post("/app-api/cms/ducoment/get_json_url", { param: item.param });
          common_vendor.index.__f__("log", "at pages/index/index.vue:489", "文章详情接口返回:", res);
          let data = res;
          if (typeof res === "string" && res.trim().startsWith("http")) {
            const cdnRes = await this.$http.get(res);
            data = cdnRes;
          } else if (typeof res === "object" && res !== null) {
            const possibleUrl = res.content || res.data || res.result || res.text || res.url || "";
            if (typeof possibleUrl === "string" && possibleUrl.trim().startsWith("http")) {
              const cdnRes = await this.$http.get(possibleUrl);
              data = cdnRes;
            }
          }
          this.hideLoading();
          if (data && (data.openMode == 3 || data.openMode === "3") && data.filePath) {
            common_vendor.index.__f__("log", "at pages/index/index.vue:508", "文件模式,直接打开PDF:", data.filePath);
            this.openFile(data.filePath, item.title);
          } else {
            const title = item.title || "";
            const date = item.date || item.createTime || "";
            const param = item.param || "";
            common_vendor.index.navigateTo({
              url: `/pages/article/detail?title=${encodeURIComponent(title)}&date=${encodeURIComponent(date)}&param=${encodeURIComponent(param)}`
            });
          }
        } catch (error) {
          this.hideLoading();
          common_vendor.index.__f__("error", "at pages/index/index.vue:522", "获取详情失败:", error);
          const title = item.title || "";
          const date = item.date || item.createTime || "";
          const param = item.param || "";
          common_vendor.index.navigateTo({
            url: `/pages/article/detail?title=${encodeURIComponent(title)}&date=${encodeURIComponent(date)}&param=${encodeURIComponent(param)}`
          });
        }
      } else {
        const title = item.title || "";
        const date = item.date || item.createTime || "";
        const param = item.param || "";
        common_vendor.index.navigateTo({
          url: `/pages/article/detail?title=${encodeURIComponent(title)}&date=${encodeURIComponent(date)}&param=${encodeURIComponent(param)}`
        });
      }
    },
    // 打开文件(PDF等直接下载后用系统应用打开)
    openFile(filePath, title) {
      if (!filePath) {
        common_vendor.index.showToast({ title: "文件路径为空", icon: "none" });
        common_vendor.index.__f__("error", "at pages/index/index.vue:548", "filePath为空,无法打开文件");
        return;
      }
      common_vendor.index.__f__("log", "at pages/index/index.vue:552", "打开文件:", filePath);
      let url = filePath;
      if (!url.startsWith("http")) {
        url = "https://" + url;
      }
      this.showLoading("正在打开...");
      common_vendor.index.downloadFile({
        url,
        success: (res) => {
          if (res.statusCode === 200) {
            common_vendor.index.openDocument({
              filePath: res.tempFilePath,
              showMenu: true,
              success: () => {
                this.hideLoading();
                common_vendor.index.__f__("log", "at pages/index/index.vue:573", "打开文件成功");
              },
              fail: (err) => {
                this.hideLoading();
                common_vendor.index.__f__("error", "at pages/index/index.vue:577", "打开文件失败:", err);
                common_vendor.index.showToast({ title: "打开失败", icon: "none" });
              }
            });
          } else {
            this.hideLoading();
            common_vendor.index.showToast({ title: "下载失败", icon: "none" });
          }
        },
        fail: (err) => {
          this.hideLoading();
          common_vendor.index.__f__("error", "at pages/index/index.vue:588", "下载文件失败:", err);
          common_vendor.index.showToast({ title: "下载失败", icon: "none" });
        }
      });
    },
    openCharmDetail(item) {
      this.currentImageIndex = this.charmList.findIndex((img) => img === item);
      if (this.currentImageIndex === -1)
        this.currentImageIndex = 0;
      this.currentImage = item;
      this.showImagePopup = true;
    },
    onImageChange(e) {
      this.currentImageIndex = e.detail.current;
      this.currentImage = this.charmList[this.currentImageIndex];
    },
    closeImagePopup() {
      this.showImagePopup = false;
      this.currentImage = {};
      this.currentImageIndex = 0;
    },
    openPeopleDetail(person) {
      common_vendor.index.navigateTo({
        url: `/pages/people/detail?title=${encodeURIComponent(person.title)}&imageUrl=${encodeURIComponent(person.imageUrl)}&remark=${encodeURIComponent(person.remark || "")}&param=${encodeURIComponent(person.param || "")}`
      });
    },
    goToQA() {
      if (!this.isQAOpen()) {
        common_vendor.index.showToast({
          title: "暂未开放",
          icon: "none",
          duration: 1500
        });
        return;
      }
      this.goToPage("/pages/QA/index");
    },
    goToPeopleList() {
      common_vendor.index.setStorageSync("peopleListData", this.peopleList);
      common_vendor.index.navigateTo({
        url: "/pages/people/index"
      });
    },
    // 加载首页数据
    async loadHomeData() {
      var _a;
      try {
        common_vendor.index.__f__("log", "at pages/index/index.vue:638", "开始获取首页数据...");
        const rlt = await this.$http.get("/app-api/cms/home/get_json_url", {}, { showLoading: false, silent: true });
        common_vendor.index.__f__("log", "at pages/index/index.vue:642", "获取到 URL:", rlt);
        const jsonUrl = typeof rlt === "string" ? rlt : rlt.url;
        if (!jsonUrl) {
          common_vendor.index.__f__("error", "at pages/index/index.vue:649", "URL 为空");
          return;
        }
        const res = await this.$http.get(jsonUrl, {}, {
          header: { "tenant-id": 167 },
          showLoading: false,
          silent: true
        });
        common_vendor.index.__f__("log", "at pages/index/index.vue:658", "首页数据:", res);
        this.homeData = res;
        common_vendor.index.__f__("log", "at pages/index/index.vue:664", "articleList 结构:", (_a = res.articleList) == null ? void 0 : _a.map((item, idx) => {
          var _a2;
          return {
            index: idx,
            title: item.title,
            childrenCount: ((_a2 = item.children) == null ? void 0 : _a2.length) || 0
          };
        }));
        if (res.articleList && res.articleList.length > 0 && res.articleList[0].children) {
          this.schoolNewsList = res.articleList[0].children.map((item) => ({
            title: item.title,
            date: item.createTime,
            ...item
          }));
          common_vendor.index.__f__("log", "at pages/index/index.vue:677", "学校动态来源:", res.articleList[0].title, "数量:", this.schoolNewsList.length);
        }
        if (res.articleList && res.articleList.length > 2 && res.articleList[2].children) {
          this.admissionNewsList = res.articleList[2].children.map((item) => ({
            title: item.title,
            date: item.createTime,
            ...item
          }));
          common_vendor.index.__f__("log", "at pages/index/index.vue:687", "招生动态来源:", res.articleList[2].title, "数量:", this.admissionNewsList.length);
        }
        this.charmList = res.imageList || [];
        this.videoList = (res.videoList || []).map((item) => ({
          ...item,
          // 兼容各种可能的图片字段名
          imageUrl: item.imageUrl || item.coverUrl || item.cover || item.poster || item.thumbnail || ""
        }));
        common_vendor.index.__f__("log", "at pages/index/index.vue:699", "专业视频数据:", this.videoList);
        this.collegeList = res.collegeList || [];
        common_vendor.index.__f__("log", "at pages/index/index.vue:703", "院系专业数据:", this.collegeList);
        if (this.collegeList.length > 0) {
          common_vendor.index.__f__("log", "at pages/index/index.vue:705", "第一个学院:", this.collegeList[0]);
        }
        if (res.personList && res.personList.length > 0 && res.personList[0].children) {
          this.peopleList = res.personList[0].children.map((item) => ({
            title: item.title,
            imageUrl: item.imageUrl,
            remark: item.remark,
            content: item.content,
            ...item
          }));
          common_vendor.index.__f__("log", "at pages/index/index.vue:717", "南院人物来源:", res.personList[0].title, "数量:", this.peopleList.length);
        }
        common_vendor.index.__f__("log", "at pages/index/index.vue:720", "数据绑定完成:", {
          schoolNews: this.schoolNewsList.length,
          admissionNews: this.admissionNewsList.length,
          charm: this.charmList.length,
          video: this.videoList.length,
          college: this.collegeList.length
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:729", "获取首页数据失败:", error);
      }
    }
  },
  onLoad() {
    common_vendor.index.__f__("log", "at pages/index/index.vue:734", "首页加载 - 简化版");
    try {
      const headerInfo = common_vendor.index.getStorageSync("headerInfo");
      if (headerInfo && headerInfo.statusBarHeight) {
        this.statusBarHeight = headerInfo.statusBarHeight;
      } else {
        const systemInfo = common_vendor.index.getSystemInfoSync();
        this.statusBarHeight = systemInfo.statusBarHeight || 0;
      }
      common_vendor.index.__f__("log", "at pages/index/index.vue:746", "状态栏高度:", this.statusBarHeight, "px");
    } catch (e) {
      common_vendor.index.__f__("error", "at pages/index/index.vue:748", "获取状态栏高度失败:", e);
      this.statusBarHeight = 20;
    }
    this.loadHomeData();
  }
};
if (!Array) {
  const _easycom_custom_tabbar2 = common_vendor.resolveComponent("custom-tabbar");
  _easycom_custom_tabbar2();
}
const _easycom_custom_tabbar = () => "../../components/custom-tabbar/custom-tabbar.js";
if (!Math) {
  _easycom_custom_tabbar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: common_assets._imports_0,
    c: common_vendor.f($data.quickNavList, (item, index, i0) => {
      return {
        a: item.icon,
        b: common_vendor.t(item.title),
        c: index,
        d: common_vendor.o(($event) => $options.goToPage(item.url), index)
      };
    }),
    d: common_vendor.f($data.gridNavList, (item, index, i0) => {
      return {
        a: common_vendor.f(item.chars, (char, charIndex, i1) => {
          return {
            a: common_vendor.t(char),
            b: charIndex
          };
        }),
        b: $options.getGridImage(index).src,
        c: common_vendor.s($options.getGridImage(index).style),
        d: index,
        e: common_vendor.o(($event) => $options.goToPage(item.url, item.isTab, item.disabled), index)
      };
    }),
    e: common_vendor.o((...args) => $options.goToVideoList && $options.goToVideoList(...args), "68"),
    f: common_vendor.f($data.videoList, (item, index, i0) => {
      return {
        a: item.imageUrl,
        b: common_vendor.t(item.title),
        c: index,
        d: common_vendor.o(($event) => $options.openVideo(item), index)
      };
    }),
    g: $data.videoList.length === 0
  }, $data.videoList.length === 0 ? {} : {}, {
    h: common_vendor.o((...args) => $options.goToMajorList && $options.goToMajorList(...args), "30"),
    i: common_vendor.f($data.collegeList.slice(0, 4), (college, index, i0) => {
      return {
        a: common_vendor.t(college.title),
        b: common_vendor.f(college.children, (major, majorIndex, i1) => {
          return {
            a: common_vendor.t(major.title),
            b: majorIndex,
            c: common_vendor.o(($event) => $options.goToMajorDetail(major, college), majorIndex)
          };
        }),
        c: index,
        d: common_vendor.o(($event) => $options.goToCollegeDetail(college), index)
      };
    }),
    j: common_vendor.f($data.collegeList.slice(4, 8), (college, index, i0) => {
      return {
        a: common_vendor.t(college.title),
        b: common_vendor.f(college.children, (major, majorIndex, i1) => {
          return {
            a: common_vendor.t(major.title),
            b: majorIndex,
            c: common_vendor.o(($event) => $options.goToMajorDetail(major, college), majorIndex)
          };
        }),
        c: index,
        d: common_vendor.o(($event) => $options.goToCollegeDetail(college), index)
      };
    }),
    k: $data.collegeList.length === 0
  }, $data.collegeList.length === 0 ? {} : {}, {
    l: common_vendor.o((...args) => $options.goToCharmList && $options.goToCharmList(...args), "a8"),
    m: common_vendor.f($data.charmList, (item, index, i0) => {
      return {
        a: item.imageUrl,
        b: index,
        c: common_vendor.o(($event) => $options.openCharmDetail(item), index)
      };
    }),
    n: $data.charmList.length === 0
  }, $data.charmList.length === 0 ? {} : {}, {
    o: common_vendor.o((...args) => $options.goToPeopleList && $options.goToPeopleList(...args), "a4"),
    p: common_vendor.f($data.peopleList, (person, index, i0) => {
      return {
        a: person.imageUrl,
        b: common_vendor.t(person.title),
        c: index,
        d: common_vendor.o(($event) => $options.openPeopleDetail(person), index)
      };
    }),
    q: $data.peopleList.length === 0
  }, $data.peopleList.length === 0 ? {} : {}, {
    r: $data.newsTabActive === "school" ? 1 : "",
    s: common_vendor.o(($event) => $options.switchNewsTab("school"), "94"),
    t: $data.newsTabActive === "admission" ? 1 : "",
    v: common_vendor.o(($event) => $options.switchNewsTab("admission"), "0b"),
    w: ($data.newsTabActive === "school" ? $data.schoolNewsList : $data.admissionNewsList).length > 0
  }, ($data.newsTabActive === "school" ? $data.schoolNewsList : $data.admissionNewsList).length > 0 ? {} : {}, {
    x: common_vendor.f($data.newsTabActive === "school" ? $data.schoolNewsList : $data.admissionNewsList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.t(item.date),
        c: index,
        d: common_vendor.o(($event) => $options.goToNewsDetail(item), index)
      };
    }),
    y: ($data.newsTabActive === "school" ? $data.schoolNewsList : $data.admissionNewsList).length === 0
  }, ($data.newsTabActive === "school" ? $data.schoolNewsList : $data.admissionNewsList).length === 0 ? {} : {}, {
    z: ($data.newsTabActive === "school" ? $data.schoolNewsList : $data.admissionNewsList).length === 0 ? 1 : "",
    A: common_assets._imports_1,
    B: common_vendor.o((...args) => $options.goToQA && $options.goToQA(...args), "ae"),
    C: $data.showImagePopup
  }, $data.showImagePopup ? {
    D: common_vendor.o((...args) => $options.closeImagePopup && $options.closeImagePopup(...args), "cf"),
    E: common_vendor.f($data.charmList, (item, index, i0) => {
      return common_vendor.e({
        a: item.imageUrl,
        b: common_vendor.o(() => {
        }, index),
        c: item.title
      }, item.title ? {
        d: common_vendor.t(item.title)
      } : {}, {
        e: index
      });
    }),
    F: $data.currentImageIndex,
    G: common_vendor.o((...args) => $options.onImageChange && $options.onImageChange(...args), "52"),
    H: common_vendor.o((...args) => $options.closeImagePopup && $options.closeImagePopup(...args), "17"),
    I: common_vendor.t($data.currentImageIndex + 1),
    J: common_vendor.t($data.charmList.length)
  } : {}, {
    K: $data.showVideoPopup
  }, $data.showVideoPopup ? {
    L: common_vendor.f($data.currentVideoList, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.title || "视频播放"),
        b: common_vendor.o((...args) => $options.closeVideoPopup && $options.closeVideoPopup(...args), index),
        c: item.videoUrl || item.cdnUrl || item.filePath,
        d: index === $data.currentVideoIndex,
        e: item.content
      }, item.content ? {
        f: item.content
      } : {}, {
        g: common_vendor.o(() => {
        }, index),
        h: index
      });
    }),
    M: $data.currentVideoIndex,
    N: common_vendor.o((...args) => $options.onVideoChange && $options.onVideoChange(...args), "6a"),
    O: common_vendor.o(() => {
    }, "e4"),
    P: common_vendor.t($data.currentVideoIndex + 1),
    Q: common_vendor.t($data.currentVideoList.length),
    R: common_vendor.o((...args) => $options.closeVideoPopup && $options.closeVideoPopup(...args), "64")
  } : {}, {
    S: common_vendor.p({
      current: 0
    }),
    T: $data.statusBarHeight * 2 + "rpx"
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
