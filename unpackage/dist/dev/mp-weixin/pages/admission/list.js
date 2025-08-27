"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_common = require("../../utils/common.js");
const tabbar = () => "../../wxcomponents/tabBars/index.js";
const _sfc_main = {
  // 注册组件
  components: {
    tabbar
  },
  data() {
    return {
      title: "Hello",
      current: -1,
      list2: [],
      params: {
        pageNo: 1,
        pageSize: 10,
        categoryType: 7,
        categoryId: "",
        title: ""
      },
      dataList: {},
      totalPage: -1,
      status: "loadmore",
      loading: true
    };
  },
  onLoad() {
    common_vendor.index.setNavigationBarTitle({
      title: "招生动态"
    });
    this.list2 = common_vendor.index.getStorageSync("ARTICLE_LIST");
    this.getData();
  },
  onReachBottom() {
    if (this.params.pageNo < this.totalPage) {
      this.params.pageNo += 1;
      this.status = "loading";
      this.getData();
    } else {
      this.status = "nomore";
    }
  },
  methods: {
    searchData() {
      this.dataList = {};
      this.params.pageNo = 1;
      this.getData();
    },
    getParamFromStr(str, key) {
      str = str.startsWith("?") ? str.slice(1) : str;
      const params = str.split("&");
      for (let param of params) {
        const [paramKey, paramValue] = param.split("=");
        if (paramKey === key) {
          return decodeURIComponent(paramValue || "");
        }
      }
      return null;
    },
    setCategoryId(str) {
      const categoryId = Number(this.getParamFromStr(str, "categoryId"));
      this.params.categoryId = categoryId;
      this.dataList = {};
      this.params.pageNo = 1;
      this.getData();
    },
    // 实例
    handleClick: utils_common.throttle((txt, e) => {
    }, 300),
    handleToPage(url) {
      common_vendor.index.navigateTo({
        url,
        fail: (err) => {
          common_vendor.index.__f__("log", "at pages/admission/list.vue:122", err);
        }
      });
    },
    async getData() {
      try {
        this.loading = true;
        const res = await this.$http.post("/app-api/cms/ducoment/page", this.params);
        this.loading = false;
        if (res.pageResult && res.pageResult.total) {
          this.dataList[this.params.pageNo] = res.pageResult.list;
          this.totalPage = Math.ceil(res.pageResult.total / this.params.pageSize);
          if (this.params.pageNo == this.totalPage)
            this.status = "nomore";
        }
      } catch (err) {
        common_vendor.index.__f__("log", "at pages/admission/list.vue:137", `函数error:`, err);
      }
    }
  }
};
if (!Array) {
  const _easycom_u_search2 = common_vendor.resolveComponent("u-search");
  const _easycom_u_sticky2 = common_vendor.resolveComponent("u-sticky");
  const _easycom_u_empty2 = common_vendor.resolveComponent("u-empty");
  const _easycom_u_loadmore2 = common_vendor.resolveComponent("u-loadmore");
  const _component_tabbar = common_vendor.resolveComponent("tabbar");
  (_easycom_u_search2 + _easycom_u_sticky2 + _easycom_u_empty2 + _easycom_u_loadmore2 + _component_tabbar)();
}
const _easycom_u_search = () => "../../uni_modules/uview-plus/components/u-search/u-search.js";
const _easycom_u_sticky = () => "../../uni_modules/uview-plus/components/u-sticky/u-sticky.js";
const _easycom_u_empty = () => "../../uni_modules/uview-plus/components/u-empty/u-empty.js";
const _easycom_u_loadmore = () => "../../uni_modules/uview-plus/components/u-loadmore/u-loadmore.js";
if (!Math) {
  (_easycom_u_search + _easycom_u_sticky + _easycom_u_empty + _easycom_u_loadmore)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.searchData),
    b: common_vendor.o($options.searchData),
    c: common_vendor.o(($event) => $data.params.title = $event),
    d: common_vendor.p({
      showAction: true,
      actionText: "搜索",
      animation: false,
      modelValue: $data.params.title
    }),
    e: $data.list2.length > 0
  }, $data.list2.length > 0 ? {
    f: common_vendor.f($data.list2, (item, index, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.o(($event) => ($data.current = index, $options.setCategoryId(item.param)), index),
        c: index,
        d: common_vendor.n($data.current == index ? "text-color fw" : "")
      };
    }),
    g: _ctx.$vw(12)
  } : {}, {
    h: _ctx.$vw(12),
    i: common_vendor.f($data.dataList, (item, index, i0) => {
      return {
        a: common_vendor.f(item, (itemChild, indexChild, i1) => {
          return common_vendor.e({
            a: common_vendor.t(itemChild.title),
            b: common_vendor.t(itemChild.createTime),
            c: itemChild.imageUrl
          }, itemChild.imageUrl ? {
            d: itemChild.imageUrl
          } : {}, {
            e: common_vendor.o(($event) => _ctx.$onHandleNtPage("/pages/article/index?" + itemChild.param + "&redisKey=" + itemChild.redisKey), index)
          });
        }),
        b: index
      };
    }),
    j: !$data.loading && JSON.stringify($data.dataList) == "{}"
  }, !$data.loading && JSON.stringify($data.dataList) == "{}" ? {
    k: common_vendor.p({
      mode: "list"
    })
  } : {}, {
    l: !(!$data.loading && JSON.stringify($data.dataList) == "{}")
  }, !(!$data.loading && JSON.stringify($data.dataList) == "{}") ? {
    m: common_vendor.p({
      status: $data.status
    })
  } : {}, {
    n: common_vendor.p({
      value: 2
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-88352b85"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/admission/list.js.map
