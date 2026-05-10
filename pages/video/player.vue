<template>
  <view class="player-page">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题�?-->
    <view class="header">
      <view class="back-btn" @click="goBack">
        <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
      </view>
      <text class="header-title" v-if="title">{{ title }}</text>
      <text class="header-title" v-else>视频播放</text>
      <view class="header-placeholder"></view>
    </view>
    
    <!-- 视频播放区域 -->
    <view class="video-container">
      <video
        v-if="videoUrl"
        class="video-player"
        :src="videoUrl"
        controls
        autoplay
        object-fit="contain"
        @error="onVideoError"
      ></video>
      <view class="error-tip" v-else>
        <text class="error-text">视频地址无效</text>
      </view>
    </view>
    
    <!-- 视频信息 -->
    <view class="video-info" v-if="title">
      <text class="info-title">{{ title }}</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 20,
      videoUrl: '',
      title: ''
    }
  },
  onLoad(options) {
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    
    // 解析参数
    if (options.url) {
      this.videoUrl = decodeURIComponent(options.url)
    }
    if (options.title) {
      this.title = decodeURIComponent(options.title)
    }
    
    console.log('视频播放页面加载:', {
      url: this.videoUrl,
      title: this.title
    })
  },
  methods: {
    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.switchTab({ url: '/pages/index/index' })
        }
      })
    },
    onVideoError(e) {
      console.error('视频播放错误:', e)
      uni.showToast({ title: '视频播放失败', icon: 'none' })
    }
  }
}
</script>

<style scoped>
.player-page {
  width: 100%;
  min-height: 100vh;
  background: #000;
  display: flex;
  flex-direction: column;
}

.status-bar {
  background: #000;
}

.header {
  padding: 20rpx 32rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #000;
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-icon {
  width: 40rpx;
  height: 40rpx;
}

.header-placeholder {
  width: 60rpx;
}

.header-title {
  font-family: HarmonyOS Sans SC;
  font-weight: 500;
  font-size: 32rpx;
  color: #fff;
  flex: 1;
  text-align: center;
  margin: 0 20rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.video-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
}

.video-player {
  width: 100%;
  height: 500rpx;
}

.error-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 500rpx;
}

.error-text {
  font-size: 32rpx;
  color: #999;
}

.video-info {
  padding: 32rpx;
  background: #000;
}

.info-title {
  font-size: 32rpx;
  color: #fff;
  font-weight: 500;
}
</style>
