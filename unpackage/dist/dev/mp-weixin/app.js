"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const utils_wx_request = require("./utils/wx.request.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/query/index.js";
  "./pages/school/info.js";
  "./pages/majorsInfo/index.js";
  "./pages/article/detail.js";
  "./pages/brochure/detail.js";
  "./pages/brochure/content.js";
  "./pages/history/index.js";
  "./pages/contact/index.js";
  "./pages/plan/index.js";
  "./pages/notice/index.js";
  "./pages/landscape/index.js";
  "./pages/questions/index.js";
  "./pages/mine/webview.js";
  "./pages/majors/indexDetail.js";
  "./pages/admission/index.js";
  "./pages/enrollment/index.js";
  "./pages/QA/index.js";
  "./pages/appointment/index.js";
  "./pages/admission-query/index.js";
  "./pages/admission-result/index.js";
  "./pages/video/index.js";
  "./pages/video/player.js";
  "./pages/major/index.js";
  "./pages/college/detail.js";
  "./pages/college/major-detail.js";
  "./pages/charm/index.js";
  "./pages/people/index.js";
  "./pages/people/detail.js";
  "./pages/privacy/index.js";
  "./pages/agreement/index.js";
  "./pages/panorama/index.js";
}
const _sfc_main = {
  onLaunch: async function() {
    let isTime = 1764378e3 * 1e3;
    common_vendor.index.setTabBarItem({
      index: 2,
      text: (/* @__PURE__ */ new Date()).getTime() > isTime ? "智能答疑" : "学校概况"
    });
    common_vendor.index.__f__("log", "at App.vue:11", "App Launch");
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
    common_vendor.index.__f__("log", "at App.vue:34", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:37", "App Hide");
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
      common_vendor.index.__f__("log", "at main.js:46", "----", rlt);
      common_vendor.index.setStorageSync("USER_TOKEN", rlt);
    },
    fail: (err) => {
      common_vendor.index.__f__("log", "at main.js:50", err);
    }
  });
};
const formatRichTextImage = (html) => {
  if (!html)
    return "";
  let formattedHtml = html.replace(/<img\b[^>]*>/gi, (match) => {
    const srcMatch = match.match(/src\s*=\s*["']([^"']+)["']/i);
    let src = srcMatch ? srcMatch[1] : "";
    if (src && !/^https?:\/\//.test(src)) {
      src = "https://你的图片服务器域名" + src;
    }
    const altMatch = match.match(/alt\s*=\s*["']([^"']*)["']/i);
    const dataHrefMatch = match.match(/data-href\s*=\s*["']([^"']*)["']/i);
    const alt = altMatch ? ` alt="${altMatch[1]}"` : "";
    const dataHref = dataHrefMatch ? ` data-href="${dataHrefMatch[1]}"` : "";
    return `<img src="${src}"${alt}${dataHref} style="max-width: 100% !important; height: auto !important; display: block !important; margin: 0 auto !important;" />`;
  });
  return formattedHtml;
};
const articleDetail = (item) => {
  if (item.openMode == 1)
    ;
  else if (item.openMode == 2) {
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
            common_vendor.index.__f__("log", "at main.js:103", "打开文档成功");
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
