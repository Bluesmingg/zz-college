<template>
  <view class="common-page">
    <!-- 状态栏 -->
    <view class="common-status-bar" :style="{ height: statusBarHeight + 'px' }"></view>

    <!-- 顶部标题栏 -->
    <view class="common-header-area">
      <view class="common-header">
        <text class="common-header-title">页面标题</text>
      </view>
    </view>

    <!-- 内容区（带圆角 + 背景） -->
    <view class="common-content-wrap">
      <!-- 背景图：全页面铺满，永不露底、不断裂 -->
      <image class="common-bg" src="/static/image/你的背景图.png" />

      <!-- 滚动内容 -->
      <scroll-view class="common-scroll" scroll-y="true">
        <view class="common-content-inner">
          <!-- ===================================== -->
          <!-- 👇 这里放你自己的页面内容 👇 -->
          <!-- ===================================== -->

          你的内容放这里...

          <!-- ===================================== -->
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 0
    }
  },
  onLoad() {
    const sys = uni.getSystemInfoSync()
    this.statusBarHeight = sys.statusBarHeight || 20
  }
}
</script>

<style scoped>
/* 通用页面容器 */
.common-page {
  width: 100%;
  min-height: 100vh;
  background: #164596;
  display: flex;
  flex-direction: column;
}

/* 状态栏 */
.common-status-bar {
  width: 100%;
  background: #164596;
}

/* 顶部蓝色区域 */
.common-header-area {
  background: #164596;
}
.common-header {
  padding: 40rpx 32rpx 28rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}
.common-header-title {
  font-size: 36rpx;
  color: #fff;
  font-weight: 700;
}

/* 内容外层：圆角 + 相对定位 */
.common-content-wrap {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0;
  overflow: hidden;
  position: relative;
  background: transparent;
}

/* 背景图：永远全屏铺满 */
.common-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  object-fit: cover;
}

/* 滚动区域 */
.common-scroll {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

/* 内容内边距 */
.common-content-inner {
  padding: 28rpx 32rpx;
}
</style>