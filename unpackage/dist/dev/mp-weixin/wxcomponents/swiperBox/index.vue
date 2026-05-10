<template>
  <view class="image-preview" v-if="show">
    <!-- 遮罩层 -->
    <view class="mask"></view>
    
    <!-- 图片容器 -->
    <view class="preview-container">
      <!-- 标题栏 -->
      <view class="preview-header">
        <view class="title-icon">
          <uni-icons type="image" size="20" color="#fff"></uni-icons>
          <text class="title">{{ currentImage.title }}</text>
        </view>
        <view class="index-info">
          <text>{{ currentIndex + 1 }} / {{ images.length }}</text>
        </view>
      </view>
      
      <!-- 图片区域 -->
      <view class="image-wrapper" @touchstart="touchStart" @touchend="touchEnd">
        <swiper
		  style="height: 100vh;"
          :current="currentIndex" 
          @change="swiperChange"
          :circular="true"
          indicator-dots="false"
        >
          <swiper-item v-for="(img, index) in images" :key="index" class="swiper-item" @click.stop="close">
            <image 
              :src="field ? img[field] : img.url" 
              mode="widthFix" 
              @click.stop="close"
            ></image>
          </swiper-item>
        </swiper>
      </view>
      
      <!-- 关闭按钮 -->
      <!-- <view class="close-btn" @click="close">
        xxx
      </view> -->
    </view>
  </view>
</template>

<script>
export default {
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
		default: ''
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
      // 显示时记录当前索引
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
      this.$emit('close');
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
      // this.endX = e.changedTouches[0].clientX;
      // // 左右滑动切换图片
      // if (this.endX - this.startX > 50) {
      //   // 向右滑动，显示上一张
      //   this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
      // } else if (this.startX - this.endX > 50) {
      //   // 向左滑动，显示下一张
      //   this.currentIndex = (this.currentIndex + 1) % this.images.length;
      // }
    }
  }
};
</script>

<style scoped>
.image-preview {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
}

.mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #000;
  opacity: 0.9;
}

.preview-container {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.preview-header {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20rpx 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  font-size: 28rpx;
  z-index: 10;
  background-color: #00000050;
}

.title-icon {
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.title {
  max-width: 400rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.image-wrapper {
  width: 100%;
  height: 100%;
 /* display: flex;
  justify-content: center;
  align-items: center; */
}
.swiper-item {
	height: 100vh;
	display: flex;
	align-items: center;
}
.swiper-item image {
	width: 100vw;
}
.preview-image {
  max-width: 100%;
  max-height: 100%;
}

.close-btn {
  position: absolute;
  bottom: 40rpx;
  right: 40rpx;
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  color: #fff;
}
</style>
