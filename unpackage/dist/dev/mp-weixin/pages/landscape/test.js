"use strict";
const common_vendor = require("../../common/vendor.js");
const swiperBox = () => "../../wxcomponents/swiperBox/index.js";
const _sfc_main = {
  components: { swiperBox },
  data() {
    return {
      showImage: false,
      currentPre: 0,
      columns: [[], []],
      // 两列瀑布流
      tabList: [],
      imageList: [],
      options: {},
      current: 0
    };
  },
  onLoad(options) {
    common_vendor.index.setNavigationBarTitle({
      title: "校园风光"
    });
    this.options = options;
    this.getData();
  },
  mounted() {
  },
  methods: {
    close() {
      this.showImage = false;
    },
    tabChange(e) {
      const { children } = e;
      this.imageList = children;
      this.columns = [[], []];
      this.distributeImages();
    },
    async getData() {
      const rlt = await this.$http.post("/app-api/cms/categoryList/getJsonUrl", { param: "categoryType=8", redisKey: "" });
      if (rlt) {
        const res = await this.$http.get(rlt, {});
        this.tabList = res;
        if (this.tabList.length > 0) {
          this.imageList = this.tabList[this.current].children;
          this.distributeImages();
        }
      }
    },
    // 初始化模拟数据
    initMockData() {
      this.imageList = ["http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu1.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu2.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu3.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu4.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu79.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu80.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu81.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu8.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu142.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu143.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu77.jpg", "http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu144.jpg", "http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu9.jpg", "http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu10.jpg", "http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu11.jpg", "http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu12.jpg", "http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu145.jpg", "http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu146.jpg", "http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu147.jpg", "http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu148.jpg", "http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu17.jpg", "http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu149.jpg", "http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu150.jpg", "http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu151.jpg", "http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu152.jpg", "http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu21.jpg", "http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu20.jpg", "http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu24.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu26.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu153.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu154.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu155.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu156.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu157.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu158.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu159.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu160.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu161.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu31.jpg", "http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu162.jpg", "http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu33.jpg", "http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu34.jpg", "http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu35.jpg", "http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu36.jpg", "http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu37.jpg", "http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu38.jpg", "http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu39.jpg", "http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu40.jpg", "http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu83.jpg", "http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu163.jpg", "http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu164.jpg", "http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu165.jpg", "http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu166.jpg", "http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu167.jpg", "http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu168.jpg", "http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu141.jpg", "http://www.bhzyxy.net/images/19/09/03/1qvhi6yn3e/tu91.jpg", "http://www.bhzyxy.net/images/19/09/03/1qvhi6yn3e/tu92.jpg", "http://www.bhzyxy.net/images/19/09/03/1qvhi6yn3e/tu93.jpg", "http://www.bhzyxy.net/images/19/09/03/1qvhi6yn3e/tu94.jpg", "http://www.bhzyxy.net/images/19/09/03/1igq0dqn4o/tu172.jpg", "http://www.bhzyxy.net/images/19/09/03/1igq0dqn4o/tu171.jpg", "http://www.bhzyxy.net/images/19/09/03/1igq0dqn4o/tu170.jpg", "http://www.bhzyxy.net/images/19/09/03/1igq0dqn4o/tu97.jpg", "http://www.bhzyxy.net/images/19/09/03/1dih8imn56/tu111.jpg", "http://www.bhzyxy.net/images/19/09/03/1dih8imn56/tu112.jpg", "http://www.bhzyxy.net/images/19/09/03/1dih8imn56/tu113.jpg", "http://www.bhzyxy.net/images/19/09/03/1dih8imn56/tu114.jpg", "http://www.bhzyxy.net/images/19/09/03/1elvge3n5x/tu117.jpg", "http://www.bhzyxy.net/images/19/09/03/1elvge3n5x/tu115.jpg", "http://www.bhzyxy.net/images/19/09/03/1vuxkhyn6g/tu124.jpg", "http://www.bhzyxy.net/images/19/09/03/1vuxkhyn6g/tu184.jpg", "http://www.bhzyxy.net/images/19/09/03/1pmmv4hn6p/tu185.jpg", "http://www.bhzyxy.net/images/19/09/03/1pmmv4hn6p/tu126.jpg", "http://www.bhzyxy.net/images/19/09/03/1kcfk7sn7e/tu186.jpg", "http://www.bhzyxy.net/images/19/09/03/1kcfk7sn7e/tu129.jpg"];
    },
    distributeImages() {
      this.imageList.forEach((img, index) => {
        img.previewIndex = index;
        const colIndex = index % 2;
        this.columns[colIndex].push(img);
      });
    },
    previewImage(url, index) {
      this.currentPre = index;
      this.showImage = true;
      return;
    }
  }
};
if (!Array) {
  const _easycom_u_tabs2 = common_vendor.resolveComponent("u-tabs");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  const _component_swiperBox = common_vendor.resolveComponent("swiperBox");
  (_easycom_u_tabs2 + _easycom_u_sticky2 + _component_swiperBox)();
}
const _easycom_u_tabs = () => "../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
if (!Math) {
  (_easycom_u_tabs + _easycom_u_sticky)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o($options.tabChange),
    b: common_vendor.p({
      list: $data.tabList,
      keyName: "title",
      status: true,
      lineColor: "#00618E"
    }),
    c: common_vendor.p({
      bgColor: "#fff"
    }),
    d: common_vendor.f($data.columns, (col, index, i0) => {
      return {
        a: common_vendor.f(col, (item, i, i1) => {
          return {
            a: i,
            b: item.imageUrl,
            c: common_vendor.o(($event) => $options.previewImage(item.imageUrl, item.previewIndex), i),
            d: common_vendor.t(item.title)
          };
        }),
        b: index
      };
    }),
    e: common_vendor.o($options.close),
    f: common_vendor.p({
      show: $data.showImage,
      images: $data.imageList,
      field: "imageUrl",
      current: $data.currentPre
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/landscape/test.js.map
