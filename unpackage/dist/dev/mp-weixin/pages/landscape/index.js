"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      // 瀑布流左右两列数据
      leftColumn: [],
      rightColumn: [],
      // 当前页码
      page: 1,
      // 每页数量
      pageSize: 20,
      // 是否正在加载
      loading: false,
      // 是否还有更多数据
      hasMore: true,
      // 模拟图片数据
      mockImages: []
    };
  },
  onLoad() {
    this.initMockData();
    this.loadData();
  },
  methods: {
    // 初始化模拟数据
    initMockData() {
      for (let i = 1; i <= 30; i++) {
        const ratio = Math.random() * 0.6 + 0.7;
        const width = 100;
        const height = Math.floor(width / ratio);
        this.mockImages.push({
          id: i,
          url: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='100%25' height='100%25' fill='%23f8f9fa'/%3E%3Cpath d='M0 0 L400 300 M400 0 L0 300' stroke='%23e9ecef' stroke-width='1'/%3E%3C/svg%3E`,
          // url: `https://picsum.photos/seed/image${i}/${width}/${height}`,
          likes: Math.floor(Math.random() * 1e3)
        });
      }
    },
    // 加载数据
    loadData() {
      if (this.loading || !this.hasMore)
        return;
      this.loading = true;
      setTimeout(() => {
        const start = (this.page - 1) * this.pageSize;
        const end = start + this.pageSize;
        const currentPageData = this.mockImages.slice(start, end);
        if (currentPageData.length === 0) {
          this.hasMore = false;
          this.loading = false;
          return;
        }
        this.assignToColumns(currentPageData);
        this.page++;
        this.loading = false;
      }, 800);
    },
    // 将数据分配到左右两列
    assignToColumns(data) {
      data.forEach((item) => {
        const leftHeight = this.getColumnHeight(this.leftColumn);
        const rightHeight = this.getColumnHeight(this.rightColumn);
        if (leftHeight <= rightHeight) {
          this.leftColumn.push(item);
        } else {
          this.rightColumn.push(item);
        }
      });
    },
    // 计算列的高度
    getColumnHeight(column) {
      return column.reduce((height, item) => {
        return height + 100;
      }, 0);
    },
    // 预览图片
    previewImage(url) {
      common_vendor.index.previewImage({
        urls: [url],
        current: url
      });
    },
    // 下拉刷新
    onPullDownRefresh() {
      this.leftColumn = [];
      this.rightColumn = [];
      this.page = 1;
      this.hasMore = true;
      this.loadData();
      common_vendor.index.stopPullDownRefresh();
    },
    // 上拉加载更多
    onReachBottom() {
      this.loadData();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.leftColumn, (item, index, i0) => {
      return {
        a: item.url,
        b: index
      };
    }),
    b: common_vendor.f($data.rightColumn, (item, index, i0) => {
      return {
        a: item.url,
        b: index
      };
    }),
    c: $data.loading,
    d: !$data.loading && $data.hasMore === false
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/landscape/index.js.map
