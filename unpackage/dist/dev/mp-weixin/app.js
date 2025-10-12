"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const utils_wx_request = require("./utils/wx.request.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/majors/index.js";
  "./pages/enrollment/index.js";
  "./pages/school/index.js";
  "./pages/mine/index.js";
  "./pages/majorsInfo/index.js";
  "./pages/article/index.js";
  "./pages/admission/index.js";
  "./pages/history/index.js";
  "./pages/school/info.js";
  "./pages/contact/index.js";
  "./pages/plan/index.js";
  "./pages/verify/index.js";
  "./pages/contact/detail.js";
  "./pages/notice/index.js";
  "./pages/landscape/index.js";
  "./pages/landscape/test.js";
  "./pages/questions/index.js";
  "./pages/mine/webview.js";
  "./pages/majorsInfo/list.js";
  "./pages/majors/indexDetail.js";
  "./pages/video/index.js";
  "./pages/majorsInfo/listTabbar.js";
  "./pages/admission/list.js";
  "./pages/QA/index.js";
  "./pages/webview/index.js";
}
const _sfc_main = {
  onLaunch: async function() {
    common_vendor.index.__f__("log", "at App.vue:6", "App Launch");
    const systemInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight || 0;
    const menuButtonInfo = common_vendor.index.getMenuButtonBoundingClientRect();
    this.menuButtonInfo = menuButtonInfo;
    if (menuButtonInfo) {
      this.navBarHeight = menuButtonInfo.height + (menuButtonInfo.top - this.statusBarHeight) * 2;
    } else {
      this.navBarHeight = 44;
    }
    common_vendor.index.setStorageSync("headerInfo", {
      statusBarHeight: this.statusBarHeight,
      navBarHeight: this.navBarHeight,
      menuButtonInfo: this.menuButtonInfo
    });
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:29", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:32", "App Hide");
  }
};
const vw = (width) => {
  return width / 375 * 100 + "vw";
};
const onHandleSwPage = (url) => {
  common_vendor.index.switchTab({
    url
  });
};
const onHandleNtPage = (url) => {
  common_vendor.index.__f__("log", "at main.js:30", "玛丽隔壁de", url);
  common_vendor.index.navigateTo({
    url,
    fail: (err) => {
      common_vendor.index.switchTab({
        url
      });
    }
  });
};
const wxLogin = async () => {
  common_vendor.index.login({
    success: async (res) => {
      common_vendor.index.__f__("log", "at main.js:43", res);
      let { code } = res;
      const rlt = await utils_wx_request.request.get("/app-api/cms/wx/code2Session", {}, { code });
      common_vendor.index.__f__("log", "at main.js:47", "----", rlt);
      common_vendor.index.setStorageSync("USER_TOKEN", rlt);
    },
    fail: (err) => {
      common_vendor.index.__f__("log", "at main.js:51", err);
    }
  });
};
const formatRichTextImage = (html) => {
  if (!html)
    return "";
  let formattedHtml = html.replace(/<img[^>]*src="([^"]+)"[^>]*>/gi, (match, src) => {
    if (src && !/^https?:\/\//.test(src)) {
      src = "https://你的图片服务器域名" + src;
    }
    return `<img src="${src}" style="max-width: 100% !important; height: auto !important; display: block; margin: 0 auto;" />`;
  });
  return formattedHtml;
};
const articleDetail = (item) => {
  if (item.openMode == 1) {
    common_vendor.index.navigateTo({
      url: "/pages/article/index?" + item.param + "&redisKey=" + item.redisKey
    });
  } else if (item.openMode == 2) {
    common_vendor.index.navigateTo({
      url: `/pages/webview/index?src=${item.webLink}`
    });
  } else if (item.openMode == 3) {
    common_vendor.index.showLoading({
      title: "加载文件"
    });
    common_vendor.wx$1.downloadFile({
      url: item.filePath,
      success: function(res) {
        common_vendor.index.hideLoading();
        let filePath = res.tempFilePath;
        common_vendor.wx$1.openDocument({
          filePath,
          showMenu: true,
          success: function(res2) {
            common_vendor.index.__f__("log", "at main.js:97", "打开文档成功");
          }
        });
      },
      fail: (err) => {
      }
    });
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.config.globalProperties.$http = utils_wx_request.request;
  app.config.globalProperties.$vw = vw;
  app.config.globalProperties.$onHandleSwPage = onHandleSwPage;
  app.config.globalProperties.$onHandleNtPage = onHandleNtPage;
  app.config.globalProperties.$wxLogin = wxLogin;
  app.config.globalProperties.$formatRichTextImage = formatRichTextImage;
  app.config.globalProperties.$articleDetail = articleDetail;
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
