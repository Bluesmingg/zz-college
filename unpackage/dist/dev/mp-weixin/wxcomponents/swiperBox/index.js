"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  props: {
    // 控制显示隐藏
    show: {
      type: Boolean,
      default: false
    },
    // 图片数组，格式: [{url: 'xxx', title: 'xxx'}, ...]
    images: {
      type: Array,
      default: () => []
    },
    // 当前显示的图片索引
    current: {
      type: Number,
      default: 0
    },
    field: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      currentIndex: this.current,
      startX: 0,
      endX: 0
    };
  },
  watch: {
    current(newVal) {
      this.currentIndex = newVal;
    },
    show(newVal) {
      if (newVal) {
        this.currentIndex = this.current;
      }
    }
  },
  computed: {
    // 当前显示的图片信息
    currentImage() {
      return this.images[this.currentIndex] || {};
    }
  },
  methods: {
    // 关闭预览
    close() {
      this.$emit("close");
    },
    // 切换图片
    swiperChange(e) {
      this.currentIndex = e.detail.current;
    },
    // 触摸开始
    touchStart(e) {
      this.startX = e.touches[0].clientX;
    },
    // 触摸结束
    touchEnd(e) {
    }
  }
};
if (!Array) {
  const _component_uni_icons = common_vendor.resolveComponent("uni-icons");
  _component_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.show
  }, $props.show ? {
    b: common_vendor.p({
      type: "image",
      size: "20",
      color: "#fff"
    }),
    c: common_vendor.t($options.currentImage.title),
    d: common_vendor.t($data.currentIndex + 1),
    e: common_vendor.t($props.images.length),
    f: common_vendor.f($props.images, (img, index, i0) => {
      return {
        a: $props.field ? img[$props.field] : img.url,
        b: common_vendor.o((...args) => $options.close && $options.close(...args), index),
        c: index,
        d: common_vendor.o((...args) => $options.close && $options.close(...args), index)
      };
    }),
    g: $data.currentIndex,
    h: common_vendor.o((...args) => $options.swiperChange && $options.swiperChange(...args)),
    i: common_vendor.o((...args) => $options.touchStart && $options.touchStart(...args)),
    j: common_vendor.o((...args) => $options.touchEnd && $options.touchEnd(...args))
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ef965fe7"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/wxcomponents/swiperBox/index.js.map
